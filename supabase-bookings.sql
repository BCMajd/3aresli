-- ==========================================================================
-- 3aresli — demandes de réservation et historique
-- --------------------------------------------------------------------------
-- À exécuter après supabase-setup.sql, avant supabase-admin.sql.
--
-- Principes :
--   * aucune réservation instantanée : le statut initial est « pending » ;
--   * le client crée, annule ou consulte ses demandes ;
--   * le prestataire accepte ou refuse uniquement les demandes qui lui sont
--     adressées ;
--   * les insertions et mises à jour directes sont révoquées : tout passe par
--     des fonctions SECURITY DEFINER qui vérifient auth.uid() ;
--   * les statuts et les instantanés (titre, prix, prestataire) restent
--     conservés dans l’historique, même si le service évolue.
-- ==========================================================================

begin;

do $$
begin
  create type public.booking_status as enum ('pending', 'accepted', 'rejected', 'cancelled');
exception
  when duplicate_object then null;
end $$;

create sequence if not exists public.booking_reference_seq start with 1;

create or replace function public.make_booking_reference()
returns text
language sql
volatile
set search_path = public, pg_temp
as $$
  select '3A-' || to_char(now(), 'YYYY') || '-' ||
    lpad(nextval('public.booking_reference_seq')::text, 4, '0');
$$;

create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  reference text not null unique default public.make_booking_reference(),
  client_id uuid not null references public.profiles(id) on delete restrict,
  client_name text not null check (char_length(client_name) between 1 and 120),
  client_email text not null check (char_length(client_email) <= 254),
  provider_id uuid not null references public.providers(id) on delete restrict,
  provider_name text not null check (char_length(provider_name) between 1 and 120),
  service_id uuid not null references public.services(id) on delete restrict,
  service_title text not null check (char_length(service_title) between 1 and 120),
  service_category text not null references public.categories(slug),
  event_date date not null,
  event_governorate text not null references public.governorates(name),
  event_city text not null check (char_length(event_city) between 1 and 80),
  event_location text not null default '' check (char_length(event_location) <= 200),
  guests integer check (guests is null or guests between 1 and 5000),
  message text not null default '' check (char_length(message) <= 1200),
  contact_name text not null check (char_length(contact_name) between 1 and 120),
  contact_email text not null check (char_length(contact_email) <= 254),
  contact_phone text not null default '' check (char_length(contact_phone) <= 30),
  price_snapshot numeric(10, 2) check (price_snapshot is null or price_snapshot >= 0),
  currency text not null default 'TND' check (currency ~ '^[A-Z]{3}$'),
  pricing_unit text not null default 'forfait'
    check (pricing_unit in ('forfait', 'personne', 'heure', 'journee', 'autre')),
  status public.booking_status not null default 'pending',
  provider_response text not null default '' check (char_length(provider_response) <= 1200),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  decided_at timestamptz,
  cancelled_at timestamptz,
  cancelled_by uuid references public.profiles(id) on delete set null
);

create table if not exists public.booking_events (
  id bigint generated always as identity primary key,
  booking_id uuid not null references public.bookings(id) on delete cascade,
  actor_id uuid references public.profiles(id) on delete set null,
  action text not null check (action in ('created', 'accepted', 'rejected', 'cancelled')),
  previous_status public.booking_status,
  new_status public.booking_status not null,
  note text not null default '' check (char_length(note) <= 1200),
  created_at timestamptz not null default now()
);

create index if not exists bookings_client_idx
  on public.bookings (client_id, created_at desc);

create index if not exists bookings_provider_idx
  on public.bookings (provider_id, created_at desc);

create index if not exists bookings_service_date_idx
  on public.bookings (service_id, event_date);

create index if not exists booking_events_booking_idx
  on public.booking_events (booking_id, created_at);

-- Une seule demande en attente par client, service et date.
create unique index if not exists bookings_one_pending_per_client_service_date
  on public.bookings (client_id, service_id, event_date)
  where status = 'pending';

-- Une seule demande acceptée par service et date.
create unique index if not exists bookings_one_accepted_per_service_date
  on public.bookings (service_id, event_date)
  where status = 'accepted';

-- --------------------------------------------------------------------------
-- Historique automatique
-- --------------------------------------------------------------------------

create or replace function public.log_booking_event()
returns trigger
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_action text;
begin
  if tg_op = 'INSERT' then
    insert into public.booking_events (
      booking_id, actor_id, action, previous_status, new_status, note
    )
    values (
      new.id, auth.uid(), 'created', null, new.status, ''
    );
    return new;
  end if;

  if new.status is distinct from old.status then
    v_action := case new.status
      when 'accepted' then 'accepted'
      when 'rejected' then 'rejected'
      when 'cancelled' then 'cancelled'
      else 'created'
    end;
    insert into public.booking_events (
      booking_id, actor_id, action, previous_status, new_status, note
    )
    values (
      new.id,
      auth.uid(),
      v_action,
      old.status,
      new.status,
      left(coalesce(new.provider_response, ''), 1200)
    );
  end if;

  return new;
end;
$$;

drop trigger if exists bookings_log_event on public.bookings;
create trigger bookings_log_event
  after insert or update on public.bookings
  for each row execute function public.log_booking_event();

drop trigger if exists bookings_set_updated_at on public.bookings;
create trigger bookings_set_updated_at
  before update on public.bookings
  for each row execute function public.set_updated_at();

-- --------------------------------------------------------------------------
-- Visibilité
-- --------------------------------------------------------------------------

create or replace function public.can_view_booking(p_booking_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  select exists (
    select 1
    from public.bookings b
    where b.id = p_booking_id
      and (
        b.client_id = auth.uid()
        or public.provider_owned_by_me(b.provider_id)
      )
  );
$$;

alter table public.bookings enable row level security;
alter table public.booking_events enable row level security;

drop policy if exists bookings_select_participants on public.bookings;
create policy bookings_select_participants
  on public.bookings for select
  to authenticated
  using (
    client_id = auth.uid()
    or public.provider_owned_by_me(provider_id)
  );

drop policy if exists booking_events_select_participants on public.booking_events;
create policy booking_events_select_participants
  on public.booking_events for select
  to authenticated
  using (public.can_view_booking(booking_id));

revoke all on public.bookings from anon, authenticated;
revoke all on public.booking_events from anon, authenticated;
revoke all on sequence public.booking_reference_seq from anon, authenticated;

grant select on public.bookings to authenticated;
grant select on public.booking_events to authenticated;

-- --------------------------------------------------------------------------
-- Création d’une demande
-- --------------------------------------------------------------------------

create or replace function public.request_booking(
  p_service_id uuid,
  p_event_date date,
  p_event_governorate text,
  p_event_city text,
  p_event_location text default '',
  p_guests integer default null,
  p_message text default '',
  p_contact_name text default '',
  p_contact_email text default '',
  p_contact_phone text default ''
)
returns public.bookings
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_uid uuid := auth.uid();
  v_profile public.profiles;
  v_service public.services;
  v_provider public.providers;
  v_booking public.bookings;
  v_client_name text;
  v_contact_email text;
begin
  if v_uid is null then
    raise exception 'Authentification requise.' using errcode = '42501';
  end if;

  select * into v_profile from public.profiles where id = v_uid;
  if not found or v_profile.role <> 'client' then
    raise exception 'Seul un compte client peut envoyer une demande.'
      using errcode = '42501';
  end if;

  if p_event_date is null or p_event_date <= current_date then
    raise exception 'Choisissez une date d’événement à venir.' using errcode = '22007';
  end if;

  if not exists (
    select 1 from public.governorates where name = p_event_governorate
  ) then
    raise exception 'Choisissez le gouvernorat de l’événement.' using errcode = '22023';
  end if;

  if coalesce(trim(p_event_city), '') = '' then
    raise exception 'Indiquez la ville de l’événement.' using errcode = '22023';
  end if;

  if p_guests is not null and (p_guests < 1 or p_guests > 5000) then
    raise exception 'Le nombre d’invités doit être un entier entre 1 et 5000.'
      using errcode = '22023';
  end if;

  select s.* into v_service
  from public.services s
  join public.providers pr on pr.id = s.provider_id
  where s.id = p_service_id
    and s.status = 'published'
    and s.deleted_at is null
    and pr.published = true
  for share of s;

  if not found then
    raise exception 'Ce service n’est plus disponible publiquement.' using errcode = '22023';
  end if;

  select * into v_provider from public.providers where id = v_service.provider_id;

  if v_provider.user_id = v_uid then
    raise exception 'Vous ne pouvez pas envoyer une demande pour votre propre service.'
      using errcode = '42501';
  end if;

  if exists (
    select 1
    from public.bookings b
    where b.client_id = v_uid
      and b.service_id = v_service.id
      and b.event_date = p_event_date
      and b.status = 'pending'
  ) then
    raise exception 'Une demande en attente existe déjà pour ce service à cette date.'
      using errcode = '23505';
  end if;

  v_client_name := trim(v_profile.first_name || ' ' || v_profile.last_name);
  v_contact_email := lower(coalesce(
    nullif(trim(p_contact_email), ''),
    auth.jwt() ->> 'email',
    ''
  ));

  if v_contact_email !~* '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]{2,}$' then
    raise exception 'L’adresse e-mail de contact n’est pas valide.' using errcode = '22023';
  end if;

  insert into public.bookings (
    client_id, client_name, client_email,
    provider_id, provider_name,
    service_id, service_title, service_category,
    event_date, event_governorate, event_city, event_location, guests,
    message, contact_name, contact_email, contact_phone,
    price_snapshot, currency, pricing_unit, status
  )
  values (
    v_uid, v_client_name, coalesce(auth.jwt() ->> 'email', ''),
    v_provider.id, v_provider.business_name,
    v_service.id, v_service.title, v_service.category_slug,
    p_event_date, p_event_governorate, trim(p_event_city),
    left(coalesce(trim(p_event_location), ''), 200), p_guests,
    left(coalesce(trim(p_message), ''), 1200),
    left(coalesce(nullif(trim(p_contact_name), ''), v_client_name), 120),
    v_contact_email,
    left(coalesce(trim(p_contact_phone), ''), 30),
    v_service.price, v_service.currency, v_service.pricing_unit, 'pending'
  )
  returning * into v_booking;

  return v_booking;
exception
  when unique_violation then
    raise exception 'Une demande en attente existe déjà pour ce service à cette date.'
      using errcode = '23505';
end;
$$;

-- --------------------------------------------------------------------------
-- Réponse du prestataire
-- --------------------------------------------------------------------------

create or replace function public.respond_booking(
  p_booking_id uuid,
  p_decision text,
  p_response text default ''
)
returns public.bookings
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_provider public.providers;
  v_booking public.bookings;
begin
  if auth.uid() is null then
    raise exception 'Authentification requise.' using errcode = '42501';
  end if;

  if p_decision not in ('accepted', 'rejected') then
    raise exception 'Décision invalide.' using errcode = '22023';
  end if;

  select * into v_provider
  from public.providers
  where user_id = auth.uid();

  if not found then
    raise exception 'Seul un compte prestataire peut traiter une demande.'
      using errcode = '42501';
  end if;

  select * into v_booking
  from public.bookings
  where id = p_booking_id
  for update;

  if not found then
    raise exception 'Demande introuvable.' using errcode = 'P0002';
  end if;

  if v_booking.provider_id <> v_provider.id then
    raise exception 'Cette demande ne vous est pas adressée.' using errcode = '42501';
  end if;

  if v_booking.status <> 'pending' then
    raise exception 'Seule une demande « En attente » peut être acceptée ou refusée.'
      using errcode = '22023';
  end if;

  if p_decision = 'accepted' and exists (
    select 1
    from public.bookings b
    where b.service_id = v_booking.service_id
      and b.event_date = v_booking.event_date
      and b.status = 'accepted'
      and b.id <> v_booking.id
  ) then
    raise exception 'Une autre demande est déjà acceptée pour ce service à cette date.'
      using errcode = '23505';
  end if;

  update public.bookings
  set status = p_decision::public.booking_status,
      provider_response = left(coalesce(p_response, ''), 1200),
      decided_at = now()
  where id = v_booking.id
  returning * into v_booking;

  return v_booking;
exception
  when unique_violation then
    raise exception 'Une autre demande est déjà acceptée pour ce service à cette date.'
      using errcode = '23505';
end;
$$;

-- --------------------------------------------------------------------------
-- Annulation par le client
-- --------------------------------------------------------------------------

create or replace function public.cancel_booking(p_booking_id uuid)
returns public.bookings
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_booking public.bookings;
begin
  if auth.uid() is null then
    raise exception 'Authentification requise.' using errcode = '42501';
  end if;

  select * into v_booking
  from public.bookings
  where id = p_booking_id
  for update;

  if not found then
    raise exception 'Demande introuvable.' using errcode = 'P0002';
  end if;

  if v_booking.client_id <> auth.uid() then
    raise exception 'Cette demande ne vous appartient pas.' using errcode = '42501';
  end if;

  if v_booking.status <> 'pending' then
    raise exception 'Seule une demande encore en attente peut être annulée.'
      using errcode = '22023';
  end if;

  update public.bookings
  set status = 'cancelled',
      cancelled_at = now(),
      cancelled_by = auth.uid()
  where id = v_booking.id
  returning * into v_booking;

  return v_booking;
end;
$$;

-- --------------------------------------------------------------------------
-- Privilèges d’exécution
-- --------------------------------------------------------------------------

revoke all on function public.log_booking_event() from public;
revoke all on function public.can_view_booking(uuid) from public;
revoke all on function public.make_booking_reference() from public;

revoke all on function public.request_booking(
  uuid, date, text, text, text, integer, text, text, text, text
) from public;
revoke all on function public.respond_booking(uuid, text, text) from public;
revoke all on function public.cancel_booking(uuid) from public;

grant execute on function public.can_view_booking(uuid) to authenticated;
grant execute on function public.request_booking(
  uuid, date, text, text, text, integer, text, text, text, text
) to authenticated;
grant execute on function public.respond_booking(uuid, text, text) to authenticated;
grant execute on function public.cancel_booking(uuid) to authenticated;

commit;
