-- ==========================================================================
-- 3aresli — administration séparée
-- --------------------------------------------------------------------------
-- À exécuter après supabase-setup.sql et supabase-bookings.sql.
--
-- L’administration n’est PAS un rôle modifiable depuis l’application. Elle
-- repose sur une table séparée, inaccessible en écriture aux clients, et sur
-- des fonctions qui vérifient public.is_admin().
--
-- Pour nommer un administrateur, utilisez uniquement l’éditeur SQL Supabase
-- (rôle postgres / service_role), jamais une page publique :
--
--   insert into public.admin_users (user_id, note, created_by)
--   select id, 'Administrateur principal', id
--   from auth.users
--   where email = 'adresse-admin@exemple.tn'
--   on conflict (user_id) do nothing;
--
-- Aucun compte administrateur de démonstration n’est créé par ce script.
-- ==========================================================================

begin;

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  note text not null default '' check (char_length(note) <= 200),
  created_at timestamptz not null default now(),
  created_by uuid references auth.users(id) on delete set null
);

create table if not exists public.admin_audit_log (
  id bigint generated always as identity primary key,
  admin_id uuid references auth.users(id) on delete set null,
  action text not null check (char_length(action) between 1 and 80),
  target_table text not null check (target_table in ('providers', 'services')),
  target_id uuid not null,
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists admin_audit_log_created_idx
  on public.admin_audit_log (created_at desc);

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  select exists (
    select 1
    from public.admin_users
    where user_id = auth.uid()
  );
$$;

alter table public.admin_users enable row level security;
alter table public.admin_audit_log enable row level security;

-- Aucun accès direct en écriture, même pour un administrateur.
revoke all on public.admin_users from anon, authenticated;
revoke all on public.admin_audit_log from anon, authenticated;
grant select on public.admin_audit_log to authenticated;

drop policy if exists admin_audit_log_admin_read on public.admin_audit_log;
create policy admin_audit_log_admin_read
  on public.admin_audit_log for select
  to authenticated
  using (public.is_admin());

-- Lectures élargies pour l’administration. Les écritures restent contrôlées
-- par les politiques propriétaires ou par les RPC ci-dessous.
drop policy if exists profiles_admin_read on public.profiles;
create policy profiles_admin_read
  on public.profiles for select
  to authenticated
  using (public.is_admin());

drop policy if exists providers_admin_read on public.providers;
create policy providers_admin_read
  on public.providers for select
  to authenticated
  using (public.is_admin());

drop policy if exists services_admin_read on public.services;
create policy services_admin_read
  on public.services for select
  to authenticated
  using (public.is_admin());

drop policy if exists bookings_admin_read on public.bookings;
create policy bookings_admin_read
  on public.bookings for select
  to authenticated
  using (public.is_admin());

drop policy if exists booking_events_admin_read on public.booking_events;
create policy booking_events_admin_read
  on public.booking_events for select
  to authenticated
  using (public.is_admin());

drop policy if exists favorites_admin_read on public.favorites;
create policy favorites_admin_read
  on public.favorites for select
  to authenticated
  using (public.is_admin());

-- --------------------------------------------------------------------------
-- Tableau de bord
-- --------------------------------------------------------------------------

create or replace function public.admin_dashboard()
returns jsonb
language plpgsql
stable
security definer
set search_path = public, pg_temp
as $$
declare
  v_result jsonb;
begin
  if not public.is_admin() then
    raise exception 'Accès administrateur requis.' using errcode = '42501';
  end if;

  select jsonb_build_object(
    'generated_at', now(),
    'counts', jsonb_build_object(
      'profiles', (select count(*) from public.profiles),
      'providers', (select count(*) from public.providers),
      'published_providers', (select count(*) from public.providers where published),
      'services', (select count(*) from public.services where deleted_at is null),
      'published_services', (
        select count(*) from public.services
        where status = 'published' and deleted_at is null
      ),
      'bookings', (select count(*) from public.bookings),
      'pending_bookings', (select count(*) from public.bookings where status = 'pending')
    ),
    'latest_bookings', coalesce((
      select jsonb_agg(item order by created_at desc)
      from (
        select jsonb_build_object(
          'id', b.id,
          'reference', b.reference,
          'status', b.status,
          'client_name', b.client_name,
          'provider_name', b.provider_name,
          'service_title', b.service_title,
          'event_date', b.event_date,
          'created_at', b.created_at
        ) as item,
        b.created_at
        from public.bookings b
        order by b.created_at desc
        limit 10
      ) recent
    ), '[]'::jsonb),
    'latest_providers', coalesce((
      select jsonb_agg(item order by created_at desc)
      from (
        select jsonb_build_object(
          'id', p.id,
          'business_name', p.business_name,
          'published', p.published,
          'governorate', p.governorate,
          'city', p.city,
          'created_at', p.created_at,
          'services_count', (
            select count(*)
            from public.services s
            where s.provider_id = p.id
              and s.deleted_at is null
          )
        ) as item,
        p.created_at
        from public.providers p
        order by p.created_at desc
        limit 10
      ) recent
    ), '[]'::jsonb),
    'latest_services', coalesce((
      select jsonb_agg(item order by created_at desc)
      from (
        select jsonb_build_object(
          'id', s.id,
          'title', s.title,
          'status', s.status,
          'city', s.city,
          'deleted_at', s.deleted_at,
          'created_at', s.created_at,
          'provider_name', (
            select p.business_name from public.providers p where p.id = s.provider_id
          )
        ) as item,
        s.created_at
        from public.services s
        order by s.created_at desc
        limit 10
      ) recent
    ), '[]'::jsonb)
  )
  into v_result;

  return v_result;
end;
$$;

-- --------------------------------------------------------------------------
-- Modération minimale et journalisée
-- --------------------------------------------------------------------------

create or replace function public.admin_set_provider_published(
  p_provider_id uuid,
  p_published boolean
)
returns public.providers
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_provider public.providers;
begin
  if not public.is_admin() then
    raise exception 'Accès administrateur requis.' using errcode = '42501';
  end if;

  update public.providers
  set published = coalesce(p_published, false)
  where id = p_provider_id
  returning * into v_provider;

  if not found then
    raise exception 'Profil prestataire introuvable.' using errcode = 'P0002';
  end if;

  insert into public.admin_audit_log (
    admin_id, action, target_table, target_id, details
  )
  values (
    auth.uid(),
    'provider.published_changed',
    'providers',
    v_provider.id,
    jsonb_build_object('published', v_provider.published)
  );

  return v_provider;
end;
$$;

create or replace function public.admin_set_service_status(
  p_service_id uuid,
  p_status text
)
returns public.services
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_service public.services;
begin
  if not public.is_admin() then
    raise exception 'Accès administrateur requis.' using errcode = '42501';
  end if;

  if p_status not in ('draft', 'published') then
    raise exception 'Statut de service invalide.' using errcode = '22023';
  end if;

  update public.services
  set status = p_status::public.service_status
  where id = p_service_id
    and deleted_at is null
  returning * into v_service;

  if not found then
    raise exception 'Service introuvable ou supprimé.' using errcode = 'P0002';
  end if;

  insert into public.admin_audit_log (
    admin_id, action, target_table, target_id, details
  )
  values (
    auth.uid(),
    'service.status_changed',
    'services',
    v_service.id,
    jsonb_build_object('status', v_service.status)
  );

  return v_service;
end;
$$;

revoke all on function public.is_admin() from public;
revoke all on function public.admin_dashboard() from public;
revoke all on function public.admin_set_provider_published(uuid, boolean) from public;
revoke all on function public.admin_set_service_status(uuid, text) from public;

grant execute on function public.is_admin() to authenticated;
grant execute on function public.admin_dashboard() to authenticated;
grant execute on function public.admin_set_provider_published(uuid, boolean) to authenticated;
grant execute on function public.admin_set_service_status(uuid, text) to authenticated;

commit;
