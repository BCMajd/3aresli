-- ==========================================================================
-- 3aresli — schéma initial Supabase
-- --------------------------------------------------------------------------
-- À exécuter en premier dans l’éditeur SQL Supabase, avant
-- supabase-bookings.sql puis supabase-admin.sql.
--
-- Ce script crée les profils, prestataires, services, favoris, les référentiels
-- (catégories, gouvernorats), les garde-fous de rôle et les politiques RLS.
-- Les rôles autorisés sont uniquement « client » et « prestataire ».
-- L’administration est traitée séparément dans supabase-admin.sql.
-- ==========================================================================

begin;

-- --------------------------------------------------------------------------
-- Types
-- --------------------------------------------------------------------------

do $$
begin
  create type public.user_role as enum ('client', 'prestataire');
exception
  when duplicate_object then null;
end $$;

do $$
begin
  create type public.service_status as enum ('draft', 'published');
exception
  when duplicate_object then null;
end $$;

-- --------------------------------------------------------------------------
-- Référentiels
-- --------------------------------------------------------------------------

create table if not exists public.categories (
  slug text primary key,
  name text not null,
  description text not null default '',
  image text not null default '',
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.governorates (
  name text primary key,
  sort_order integer not null default 0
);

insert into public.categories (slug, name, description, image, sort_order) values
  ($$salles-de-mariage$$, $$Salles de mariage$$, $$Salles de réception, domaines et espaces à privatiser pour la cérémonie et la fête.$$, $$images/illustration-salles-de-mariage.svg$$, 1),
  ($$traiteurs$$, $$Traiteurs$$, $$Menus, buffets et service pour les invités de la réception.$$, $$images/illustration-traiteurs.svg$$, 2),
  ($$musique-dj$$, $$Musique et DJ$$, $$Animation, orchestre et ambiance musicale de la soirée.$$, $$images/illustration-musique-dj.svg$$, 3),
  ($$photographes$$, $$Photographes$$, $$Reportage photo de la journée et des moments importants.$$, $$images/illustration-photographes.svg$$, 4),
  ($$decoration$$, $$Décoration$$, $$Mise en scène, fleurs et aménagement des espaces.$$, $$images/illustration-decoration.svg$$, 5),
  ($$maquillage-beaute$$, $$Maquillage et beauté$$, $$Soins et mise en beauté pour les mariés et leurs proches.$$, $$images/illustration-maquillage-beaute.svg$$, 6),
  ($$videastes$$, $$Vidéastes$$, $$Film et souvenirs en mouvement de la cérémonie et de la fête.$$, $$images/illustration-videastes.svg$$, 7),
  ($$voitures-de-mariage$$, $$Voitures de mariage$$, $$Véhicules et déplacements pour le grand jour.$$, $$images/illustration-voitures-de-mariage.svg$$, 8),
  ($$patisseries-gateaux$$, $$Pâtisseries et gâteaux$$, $$Pièces montées et douceurs pour la réception.$$, $$images/illustration-patisseries-gateaux.svg$$, 9),
  ($$robes-de-mariee$$, $$Robes de mariée$$, $$Robes, essayages et accompagnement des mariées.$$, $$images/illustration-robes-de-mariee.svg$$, 10),
  ($$coiffeurs$$, $$Coiffeurs$$, $$Coiffure, chignon et finitions pour le mariage.$$, $$images/illustration-coiffeurs.svg$$, 11),
  ($$autres-services$$, $$Autres services$$, $$Faire-part, cérémonie et services complémentaires.$$, $$images/illustration-autres-services.svg$$, 12)
on conflict (slug) do update
set name = excluded.name,
    description = excluded.description,
    image = excluded.image,
    sort_order = excluded.sort_order;

insert into public.governorates (name, sort_order) values
  ($$Ariana$$, 1),
  ($$Béja$$, 2),
  ($$Ben Arous$$, 3),
  ($$Bizerte$$, 4),
  ($$Gabès$$, 5),
  ($$Gafsa$$, 6),
  ($$Jendouba$$, 7),
  ($$Kairouan$$, 8),
  ($$Kasserine$$, 9),
  ($$Kébili$$, 10),
  ($$Le Kef$$, 11),
  ($$Mahdia$$, 12),
  ($$La Manouba$$, 13),
  ($$Médenine$$, 14),
  ($$Monastir$$, 15),
  ($$Nabeul$$, 16),
  ($$Sfax$$, 17),
  ($$Sidi Bouzid$$, 18),
  ($$Siliana$$, 19),
  ($$Sousse$$, 20),
  ($$Tataouine$$, 21),
  ($$Tozeur$$, 22),
  ($$Tunis$$, 23),
  ($$Zaghouan$$, 24)
on conflict (name) do nothing;

-- --------------------------------------------------------------------------
-- Profils, prestataires, services, favoris
-- --------------------------------------------------------------------------

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  role public.user_role not null default 'client',
  first_name text not null check (char_length(first_name) between 1 and 60),
  last_name text not null check (char_length(last_name) between 1 and 60),
  phone text not null default '' check (char_length(phone) <= 30),
  city text not null default '' check (char_length(city) <= 80),
  wedding_date date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.providers (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references public.profiles(id) on delete cascade,
  business_name text not null check (char_length(business_name) between 1 and 120),
  description text not null default '' check (char_length(description) <= 4000),
  governorate text not null references public.governorates(name),
  city text not null check (char_length(city) between 1 and 80),
  zone text not null default '' check (char_length(zone) <= 120),
  phone text not null default '' check (char_length(phone) <= 30),
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  provider_id uuid not null references public.providers(id) on delete restrict,
  category_slug text not null references public.categories(slug),
  title text not null check (char_length(title) between 1 and 120),
  description text not null default '' check (char_length(description) <= 4000),
  governorate text not null references public.governorates(name),
  city text not null check (char_length(city) between 1 and 80),
  zone text not null default '' check (char_length(zone) <= 120),
  price numeric(10, 2) check (price is null or price >= 0),
  currency text not null default 'TND' check (currency ~ '^[A-Z]{3}$'),
  pricing_unit text not null default 'forfait'
    check (pricing_unit in ('forfait', 'personne', 'heure', 'journee', 'autre')),
  availability_note text not null default '' check (char_length(availability_note) <= 500),
  image text not null default '' check (char_length(image) <= 300),
  status public.service_status not null default 'draft',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

create table if not exists public.favorites (
  client_id uuid not null references public.profiles(id) on delete cascade,
  provider_id uuid not null references public.providers(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (client_id, provider_id)
);

create index if not exists providers_published_idx
  on public.providers (published)
  where published;

create index if not exists services_public_idx
  on public.services (category_slug, governorate)
  where status = 'published' and deleted_at is null;

create index if not exists services_provider_idx
  on public.services (provider_id);

create index if not exists favorites_provider_idx
  on public.favorites (provider_id);

-- --------------------------------------------------------------------------
-- Fonctions utilitaires
-- --------------------------------------------------------------------------

create or replace function public.set_updated_at()
returns trigger
language plpgsql
security invoker
set search_path = public, pg_temp
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create or replace function public.current_user_role()
returns public.user_role
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  select role from public.profiles where id = auth.uid();
$$;

create or replace function public.provider_owned_by_me(p_provider_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  select exists (
    select 1
    from public.providers
    where id = p_provider_id
      and user_id = auth.uid()
  );
$$;

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  requested text := coalesce(new.raw_user_meta_data ->> 'role', 'client');
  safe_role public.user_role;
begin
  if requested = 'prestataire' then
    safe_role := 'prestataire';
  else
    safe_role := 'client';
  end if;

  insert into public.profiles (id, role, first_name, last_name, phone)
  values (
    new.id,
    safe_role,
    left(coalesce(nullif(trim(new.raw_user_meta_data ->> 'first_name'), ''), 'À compléter'), 60),
    left(coalesce(nullif(trim(new.raw_user_meta_data ->> 'last_name'), ''), 'À compléter'), 60),
    left(coalesce(new.raw_user_meta_data ->> 'phone', ''), 30)
  )
  on conflict (id) do nothing;

  return new;
end;
$$;

create or replace function public.prevent_profile_role_change()
returns trigger
language plpgsql
security definer
set search_path = public, pg_temp
as $$
begin
  if new.role is distinct from old.role and auth.uid() is not null then
    raise exception 'Le rôle du profil ne peut pas être modifié depuis le client.'
      using errcode = '42501';
  end if;
  return new;
end;
$$;

create or replace function public.prevent_provider_reassignment()
returns trigger
language plpgsql
security definer
set search_path = public, pg_temp
as $$
begin
  if new.user_id is distinct from old.user_id then
    raise exception 'Le propriétaire du profil prestataire ne peut pas être modifié.'
      using errcode = '42501';
  end if;
  return new;
end;
$$;

create or replace function public.prevent_service_provider_change()
returns trigger
language plpgsql
security definer
set search_path = public, pg_temp
as $$
begin
  if new.provider_id is distinct from old.provider_id then
    raise exception 'Un service ne peut pas être déplacé vers un autre prestataire.'
      using errcode = '42501';
  end if;
  return new;
end;
$$;

-- --------------------------------------------------------------------------
-- Triggers
-- --------------------------------------------------------------------------

drop trigger if exists profiles_set_updated_at on public.profiles;
create trigger profiles_set_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

drop trigger if exists providers_set_updated_at on public.providers;
create trigger providers_set_updated_at
  before update on public.providers
  for each row execute function public.set_updated_at();

drop trigger if exists services_set_updated_at on public.services;
create trigger services_set_updated_at
  before update on public.services
  for each row execute function public.set_updated_at();

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

drop trigger if exists profiles_guard_role on public.profiles;
create trigger profiles_guard_role
  before update on public.profiles
  for each row execute function public.prevent_profile_role_change();

drop trigger if exists providers_guard_owner on public.providers;
create trigger providers_guard_owner
  before update on public.providers
  for each row execute function public.prevent_provider_reassignment();

drop trigger if exists services_guard_provider on public.services;
create trigger services_guard_provider
  before update on public.services
  for each row execute function public.prevent_service_provider_change();

-- --------------------------------------------------------------------------
-- RLS
-- --------------------------------------------------------------------------

alter table public.categories enable row level security;
alter table public.governorates enable row level security;
alter table public.profiles enable row level security;
alter table public.providers enable row level security;
alter table public.services enable row level security;
alter table public.favorites enable row level security;

drop policy if exists categories_public_read on public.categories;
create policy categories_public_read
  on public.categories for select
  to anon, authenticated
  using (true);

drop policy if exists governorates_public_read on public.governorates;
create policy governorates_public_read
  on public.governorates for select
  to anon, authenticated
  using (true);

drop policy if exists profiles_select_own on public.profiles;
create policy profiles_select_own
  on public.profiles for select
  to authenticated
  using (id = auth.uid());

drop policy if exists profiles_update_own on public.profiles;
create policy profiles_update_own
  on public.profiles for update
  to authenticated
  using (id = auth.uid())
  with check (id = auth.uid());

drop policy if exists providers_public_read on public.providers;
create policy providers_public_read
  on public.providers for select
  to anon, authenticated
  using (published = true);

drop policy if exists providers_owner_read on public.providers;
create policy providers_owner_read
  on public.providers for select
  to authenticated
  using (user_id = auth.uid());

drop policy if exists providers_owner_insert on public.providers;
create policy providers_owner_insert
  on public.providers for insert
  to authenticated
  with check (
    user_id = auth.uid()
    and public.current_user_role() = 'prestataire'
  );

drop policy if exists providers_owner_update on public.providers;
create policy providers_owner_update
  on public.providers for update
  to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

drop policy if exists services_public_read on public.services;
create policy services_public_read
  on public.services for select
  to anon, authenticated
  using (
    status = 'published'
    and deleted_at is null
    and exists (
      select 1
      from public.providers p
      where p.id = services.provider_id
        and p.published = true
    )
  );

drop policy if exists services_owner_read on public.services;
create policy services_owner_read
  on public.services for select
  to authenticated
  using (public.provider_owned_by_me(provider_id));

drop policy if exists services_owner_insert on public.services;
create policy services_owner_insert
  on public.services for insert
  to authenticated
  with check (public.provider_owned_by_me(provider_id));

drop policy if exists services_owner_update on public.services;
create policy services_owner_update
  on public.services for update
  to authenticated
  using (public.provider_owned_by_me(provider_id))
  with check (public.provider_owned_by_me(provider_id));

drop policy if exists favorites_select_own on public.favorites;
create policy favorites_select_own
  on public.favorites for select
  to authenticated
  using (client_id = auth.uid());

drop policy if exists favorites_insert_own on public.favorites;
create policy favorites_insert_own
  on public.favorites for insert
  to authenticated
  with check (
    client_id = auth.uid()
    and public.current_user_role() = 'client'
    and exists (
      select 1
      from public.providers p
      where p.id = provider_id
        and p.published = true
    )
  );

drop policy if exists favorites_delete_own on public.favorites;
create policy favorites_delete_own
  on public.favorites for delete
  to authenticated
  using (client_id = auth.uid());

-- --------------------------------------------------------------------------
-- Privilèges : moindre privilège, colonnes sensibles non modifiables
-- --------------------------------------------------------------------------

revoke all on public.categories from anon, authenticated;
revoke all on public.governorates from anon, authenticated;
revoke all on public.profiles from anon, authenticated;
revoke all on public.providers from anon, authenticated;
revoke all on public.services from anon, authenticated;
revoke all on public.favorites from anon, authenticated;

grant select on public.categories to anon, authenticated;
grant select on public.governorates to anon, authenticated;

grant select on public.profiles to authenticated;
grant update (first_name, last_name, phone, city, wedding_date)
  on public.profiles to authenticated;

grant select on public.providers to anon, authenticated;
grant insert (
  user_id, business_name, description, governorate, city, zone, phone, published
) on public.providers to authenticated;
grant update (
  business_name, description, governorate, city, zone, phone, published
) on public.providers to authenticated;

grant select on public.services to anon, authenticated;
grant insert (
  provider_id, category_slug, title, description, governorate, city, zone,
  price, currency, pricing_unit, availability_note, image, status
) on public.services to authenticated;
grant update (
  category_slug, title, description, governorate, city, zone, price, currency,
  pricing_unit, availability_note, image, status, deleted_at
) on public.services to authenticated;

grant select on public.favorites to authenticated;
grant insert (client_id, provider_id) on public.favorites to authenticated;
grant delete on public.favorites to authenticated;

-- Les fonctions internes ne sont pas exécutables librement par les clients.
revoke all on function public.handle_new_user() from public;
revoke all on function public.set_updated_at() from public;
revoke all on function public.prevent_profile_role_change() from public;
revoke all on function public.prevent_provider_reassignment() from public;
revoke all on function public.prevent_service_provider_change() from public;
revoke all on function public.current_user_role() from public;
revoke all on function public.provider_owned_by_me(uuid) from public;
grant execute on function public.current_user_role() to authenticated;
grant execute on function public.provider_owned_by_me(uuid) to authenticated;

commit;
