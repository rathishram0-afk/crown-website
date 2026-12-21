-- CROWNEDIA Outdoor Advertising Platform - Initial PostgreSQL Schema
-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- 1. PROFILES (Admin / Staff users linked to auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text unique not null,
  full_name text,
  role text not null default 'viewer' check (role in ('admin', 'editor', 'viewer')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. SERVICES
create table if not exists public.services (
  id uuid primary key default uuid_generate_v4(),
  slug text unique not null,
  title text not null,
  short_description text not null,
  description text not null,
  category text not null,
  main_image text,
  gallery jsonb default '[]'::jsonb,
  features jsonb default '[]'::jsonb,
  specs jsonb default '[]'::jsonb,
  is_featured boolean not null default false,
  is_published boolean not null default true,
  display_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 3. LOCATIONS
create table if not exists public.locations (
  id uuid primary key default uuid_generate_v4(),
  slug text unique not null,
  name text not null,
  area text not null,
  address text not null,
  city text not null default 'Chennai',
  latitude double precision not null,
  longitude double precision not null,
  format text not null,
  dimensions text not null,
  lighting text not null,
  availability text not null default 'Available' check (availability in ('Available', 'Booked', 'Upcoming')),
  nearby_landmarks jsonb default '[]'::jsonb,
  description text,
  is_featured boolean not null default false,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_locations_area on public.locations(area);
create index if not exists idx_locations_format on public.locations(format);
create index if not exists idx_locations_availability on public.locations(availability);

-- 4. LOCATION IMAGES
create table if not exists public.location_images (
  id uuid primary key default uuid_generate_v4(),
  location_id uuid not null references public.locations(id) on delete cascade,
  image_url text not null,
  caption text,
  is_primary boolean not null default false,
  display_order int not null default 0,
  created_at timestamptz not null default now()
);

-- 5. CAMPAIGNS (Portfolio)
create table if not exists public.campaigns (
  id uuid primary key default uuid_generate_v4(),
  slug text unique not null,
  title text not null,
  client_name text not null,
  format text not null,
  location_name text not null,
  area text,
  description text,
  image_url text,
  completion_date date,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 6. CLIENTS
create table if not exists public.clients (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  industry text,
  logo_url text,
  description text,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 7. ENQUIRIES
create table if not exists public.enquiries (
  id uuid primary key default uuid_generate_v4(),
  full_name text not null,
  company_name text not null,
  phone text not null,
  email text not null,
  service_names jsonb not null default '[]'::jsonb,
  preferred_locations jsonb not null default '[]'::jsonb,
  start_date date,
  duration text,
  budget text,
  requirements text,
  status text not null default 'New' check (status in ('New', 'Contacted', 'In Discussion', 'Quotation Sent', 'Converted', 'Closed')),
  internal_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_enquiries_status on public.enquiries(status);

-- 8. ENQUIRY ITEMS
create table if not exists public.enquiry_items (
  id uuid primary key default uuid_generate_v4(),
  enquiry_id uuid not null references public.enquiries(id) on delete cascade,
  location_id uuid references public.locations(id) on delete set null,
  service_id uuid references public.services(id) on delete set null,
  notes text,
  created_at timestamptz not null default now()
);

-- 9. AVAILABILITY
create table if not exists public.availability (
  id uuid primary key default uuid_generate_v4(),
  location_id uuid not null references public.locations(id) on delete cascade,
  start_date date not null,
  end_date date not null,
  status text not null default 'Booked' check (status in ('Available', 'Booked', 'Maintenance')),
  notes text,
  created_at timestamptz not null default now()
);

-- 10. SITE SETTINGS
create table if not exists public.site_settings (
  id uuid primary key default uuid_generate_v4(),
  key text unique not null,
  value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- ROW LEVEL SECURITY (RLS)
alter table public.profiles enable row level security;
alter table public.services enable row level security;
alter table public.locations enable row level security;
alter table public.location_images enable row level security;
alter table public.campaigns enable row level security;
alter table public.clients enable row level security;
alter table public.enquiries enable row level security;
alter table public.enquiry_items enable row level security;
alter table public.availability enable row level security;
alter table public.site_settings enable row level security;

-- Helper function to check admin role
create or replace function public.is_admin()
returns boolean as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role in ('admin', 'editor')
  );
$$ language sql security definer;

-- Public Read Policies
create policy "Public can view published services" on public.services
  for select using (is_published = true);

create policy "Public can view published locations" on public.locations
  for select using (is_published = true);

create policy "Public can view location images" on public.location_images
  for select using (true);

create policy "Public can view published campaigns" on public.campaigns
  for select using (is_published = true);

create policy "Public can view published clients" on public.clients
  for select using (is_published = true);

-- Public Enquiry Submission
create policy "Public can submit enquiries" on public.enquiries
  for insert with check (true);

-- Admin Full Access Policies
create policy "Admins manage services" on public.services
  for all using (public.is_admin());

create policy "Admins manage locations" on public.locations
  for all using (public.is_admin());

create policy "Admins manage location_images" on public.location_images
  for all using (public.is_admin());

create policy "Admins manage campaigns" on public.campaigns
  for all using (public.is_admin());

create policy "Admins manage clients" on public.clients
  for all using (public.is_admin());

create policy "Admins manage enquiries" on public.enquiries
  for all using (public.is_admin());

create policy "Admins manage enquiry_items" on public.enquiry_items
  for all using (public.is_admin());

create policy "Admins manage availability" on public.availability
  for all using (public.is_admin());

create policy "Admins manage site_settings" on public.site_settings
  for all using (public.is_admin());
