-- DORO initial schema. Run this in the SQL Editor for a dedicated DORO Supabase project.
create extension if not exists pgcrypto;

create table if not exists public.businesses (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  name text not null check (char_length(name) between 2 and 120),
  name_ar text,
  slug text not null unique check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  category text not null default 'other' check (category in ('food','shopping','wellness','services','entertainment','travel','home','education','automotive','other')),
  description text,
  description_ar text,
  city text,
  country_code char(2),
  address text,
  latitude double precision check (latitude is null or latitude between -90 and 90),
  longitude double precision check (longitude is null or longitude between -180 and 180),
  cover_image_url text,
  phone text,
  website_url text,
  is_open boolean not null default false,
  average_rating numeric(2,1) check (average_rating is null or average_rating between 0 and 5),
  is_published boolean not null default false,
  status text not null default 'pending' check (status in ('pending','approved','rejected','suspended')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.offers (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses(id) on delete cascade,
  title text not null check (char_length(title) between 2 and 140),
  title_ar text,
  description text,
  description_ar text,
  discount_label text,
  starts_at timestamptz,
  ends_at timestamptz,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  check (ends_at is null or starts_at is null or ends_at > starts_at)
);

create index if not exists businesses_public_listing_idx on public.businesses (status, is_published, created_at desc);
create index if not exists businesses_category_idx on public.businesses (category);
create index if not exists businesses_owner_idx on public.businesses (owner_id);
create index if not exists offers_business_active_idx on public.offers (business_id, is_active, starts_at, ends_at);

alter table public.businesses enable row level security;
alter table public.offers enable row level security;

-- Public visitors can only read approved, published listings.
drop policy if exists "Public can view approved businesses" on public.businesses;
create policy "Public can view approved businesses"
  on public.businesses for select to anon, authenticated
  using ((is_published = true and status = 'approved') or owner_id = (select auth.uid()));

-- A signed-in owner can create only listings they own. New listings require moderation.
drop policy if exists "Owners can create businesses" on public.businesses;
create policy "Owners can create businesses"
  on public.businesses for insert to authenticated
  with check (owner_id = (select auth.uid()) and status = 'pending' and is_published = false);

drop policy if exists "Owners can update their businesses" on public.businesses;
create policy "Owners can update their businesses"
  on public.businesses for update to authenticated
  using (owner_id = (select auth.uid()))
  with check (owner_id = (select auth.uid()));

drop policy if exists "Owners can delete their businesses" on public.businesses;
create policy "Owners can delete their businesses"
  on public.businesses for delete to authenticated
  using (owner_id = (select auth.uid()));

-- Offers are public only while active and attached to an approved, published business.
drop policy if exists "Public can view active offers" on public.offers;
create policy "Public can view active offers"
  on public.offers for select to anon, authenticated
  using (
    (is_active = true
      and (starts_at is null or starts_at <= now())
      and (ends_at is null or ends_at >= now())
      and exists (
        select 1 from public.businesses b
        where b.id = business_id and b.is_published = true and b.status = 'approved'
      ))
    or exists (
      select 1 from public.businesses b
      where b.id = business_id and b.owner_id = (select auth.uid())
    )
  );

drop policy if exists "Owners can create offers" on public.offers;
create policy "Owners can create offers"
  on public.offers for insert to authenticated
  with check (exists (select 1 from public.businesses b where b.id = business_id and b.owner_id = (select auth.uid())));

drop policy if exists "Owners can update offers" on public.offers;
create policy "Owners can update offers"
  on public.offers for update to authenticated
  using (exists (select 1 from public.businesses b where b.id = business_id and b.owner_id = (select auth.uid())))
  with check (exists (select 1 from public.businesses b where b.id = business_id and b.owner_id = (select auth.uid())));

drop policy if exists "Owners can delete offers" on public.offers;
create policy "Owners can delete offers"
  on public.offers for delete to authenticated
  using (exists (select 1 from public.businesses b where b.id = business_id and b.owner_id = (select auth.uid())));

-- Explicit grants are required: newly-created public tables are not auto-exposed to the Data API.
grant usage on schema public to anon, authenticated;
grant select on public.businesses, public.offers to anon, authenticated;
grant insert, delete on public.businesses, public.offers to authenticated;
grant update (name, name_ar, slug, category, description, description_ar, city, country_code, address, latitude, longitude, cover_image_url, phone, website_url, is_open, average_rating, updated_at) on public.businesses to authenticated;
grant update (title, title_ar, description, description_ar, discount_label, starts_at, ends_at, is_active) on public.offers to authenticated;
