-- INSYRAA Real Estate & Property Developers
-- PostgreSQL / Supabase Initial Schema with Row Level Security

create extension if not exists "pgcrypto";

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  email text not null unique,
  phone text,
  role text not null default 'viewer' check (role in ('admin', 'editor', 'sales', 'viewer')),
  created_at timestamptz not null default now()
);

create table if not exists public.locations (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  city text not null,
  state text not null,
  country text not null default 'India',
  latitude double precision,
  longitude double precision,
  description text,
  is_approximate boolean not null default true,
  verified boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  project_type text not null,
  description text not null,
  location text not null,
  location_id uuid references public.locations(id) on delete set null,
  latitude double precision,
  longitude double precision,
  project_status text not null check (project_status in ('Completed', 'Under Construction', 'Upcoming', 'Proposed')),
  start_date date,
  expected_completion text,
  rera_id text,
  rera_authority text,
  rera_url text,
  hero_image text,
  brochure_url text,
  amenities_json jsonb not null default '[]'::jsonb,
  highlights_json jsonb not null default '[]'::jsonb,
  faqs_json jsonb not null default '[]'::jsonb,
  is_sample boolean not null default true,
  featured boolean not null default false,
  verified boolean not null default false,
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.properties (
  id uuid primary key default gen_random_uuid(),
  project_id uuid references public.projects(id) on delete set null,
  title text not null,
  slug text not null unique,
  property_type text not null,
  description text not null,
  price numeric(14, 2),
  price_mode text not null default 'price_on_request' check (price_mode in ('fixed', 'starting', 'price_on_request')),
  price_notes text,
  bhk integer,
  bedrooms integer,
  bathrooms integer,
  built_up_area numeric(10, 2),
  carpet_area numeric(10, 2),
  plot_area numeric(10, 2),
  area_unit text not null default 'sq. ft.',
  floor integer,
  total_floors integer,
  parking text,
  facing text,
  furnishing_status text,
  possession_status text not null,
  availability_status text not null default 'Available' check (availability_status in ('Available', 'Reserved', 'Sold', 'Under Construction', 'Ready to Move', 'Upcoming', 'Proposed')),
  location text not null,
  location_id uuid references public.locations(id) on delete set null,
  latitude double precision,
  longitude double precision,
  is_sample boolean not null default true,
  featured boolean not null default false,
  verified boolean not null default false,
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.property_images (
  id uuid primary key default gen_random_uuid(),
  property_id uuid not null references public.properties(id) on delete cascade,
  image_url text not null,
  alt_text text not null,
  caption text,
  is_rendering boolean not null default false,
  credit text,
  license text,
  sort_order integer not null default 0
);

create table if not exists public.property_documents (
  id uuid primary key default gen_random_uuid(),
  project_id uuid references public.projects(id) on delete cascade,
  property_id uuid references public.properties(id) on delete cascade,
  document_name text not null,
  document_url text not null,
  document_type text not null check (document_type in ('floor_plan', 'site_plan', 'brochure', 'specification', 'approval')),
  public_access boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.amenities (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  description text
);

create table if not exists public.project_amenities (
  project_id uuid not null references public.projects(id) on delete cascade,
  amenity_id uuid not null references public.amenities(id) on delete cascade,
  primary key (project_id, amenity_id)
);

create table if not exists public.project_units (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  unit_number text not null,
  unit_type text not null,
  floor integer,
  area numeric(10, 2) not null,
  area_unit text not null default 'sq. ft.',
  price numeric(14, 2),
  status text not null default 'Available' check (status in ('Available', 'Reserved', 'Sold')),
  reserved_until timestamptz,
  unique (project_id, unit_number)
);

create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null,
  phone text not null,
  email text,
  project_id uuid references public.projects(id) on delete set null,
  property_id uuid references public.properties(id) on delete set null,
  budget text,
  message text not null,
  source_page text not null default '/',
  preferred_contact text default 'Phone / WhatsApp',
  status text not null default 'New',
  consent boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.site_visits (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null,
  phone text not null,
  email text,
  project_id uuid references public.projects(id) on delete set null,
  property_id uuid references public.properties(id) on delete set null,
  preferred_date date not null,
  preferred_time text not null,
  visitors_count integer default 1,
  visit_mode text not null default 'In-Person Walkthrough',
  status text not null default 'Pending' check (status in ('Pending', 'Confirmed', 'Rescheduled', 'Completed', 'Cancelled')),
  notes text,
  consent boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  enquiry_id uuid not null references public.enquiries(id) on delete cascade,
  assigned_to uuid references public.profiles(id) on delete set null,
  lead_status text not null default 'New' check (lead_status in ('New', 'Contact pending', 'Contacted', 'Qualified', 'Site visit scheduled', 'Site visit completed', 'Negotiation', 'Converted', 'Closed', 'Not interested')),
  priority text not null default 'Normal' check (priority in ('Low', 'Normal', 'High')),
  next_follow_up timestamptz,
  internal_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null,
  quote text not null,
  project_id uuid references public.projects(id) on delete set null,
  consent_confirmed boolean not null default false,
  verified boolean not null default false,
  published boolean not null default false
);

create table if not exists public.business_settings (
  id uuid primary key default gen_random_uuid(),
  setting_key text not null unique,
  setting_value jsonb not null,
  updated_at timestamptz not null default now()
);

create table if not exists public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references public.profiles(id) on delete set null,
  action text not null,
  entity_type text not null,
  entity_id text,
  payload jsonb,
  created_at timestamptz not null default now()
);

-- Indexes
create index if not exists idx_projects_slug on public.projects(slug);
create index if not exists idx_projects_published on public.projects(published, featured);
create index if not exists idx_properties_slug on public.properties(slug);
create index if not exists idx_properties_filters on public.properties(published, property_type, availability_status);
create index if not exists idx_enquiries_created on public.enquiries(created_at desc);
create index if not exists idx_site_visits_date on public.site_visits(preferred_date);

-- Row Level Security
alter table public.profiles enable row level security;
alter table public.locations enable row level security;
alter table public.projects enable row level security;
alter table public.properties enable row level security;
alter table public.property_images enable row level security;
alter table public.property_documents enable row level security;
alter table public.project_units enable row level security;
alter table public.enquiries enable row level security;
alter table public.site_visits enable row level security;
alter table public.leads enable row level security;
alter table public.testimonials enable row level security;
alter table public.business_settings enable row level security;
alter table public.audit_logs enable row level security;

-- Public Read Policies (only published / public records)
create policy "Public can read published projects" on public.projects
  for select using (published = true);

create policy "Public can read published properties" on public.properties
  for select using (published = true);

create policy "Public can read property images of published properties" on public.property_images
  for select using (
    exists (select 1 from public.properties p where p.id = property_id and p.published = true)
  );

create policy "Public can read public documents" on public.property_documents
  for select using (public_access = true);

create policy "Public can read locations" on public.locations
  for select using (true);

create policy "Public can read units of published projects" on public.project_units
  for select using (
    exists (select 1 from public.projects p where p.id = project_id and p.published = true)
  );

create policy "Public can read business settings" on public.business_settings
  for select using (true);

create policy "Public can read published verified testimonials" on public.testimonials
  for select using (published = true and verified = true and consent_confirmed = true);

create policy "Public can insert enquiries with consent" on public.enquiries
  for insert with check (consent = true);

create policy "Public can insert site visits with consent" on public.site_visits
  for insert with check (consent = true);

-- Admin Full Access helper
create or replace function public.is_admin()
returns boolean language sql security definer as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role in ('admin', 'editor')
  );
$$;

create policy "Admins manage projects" on public.projects for all using (public.is_admin());
create policy "Admins manage properties" on public.properties for all using (public.is_admin());
create policy "Admins manage units" on public.project_units for all using (public.is_admin());
create policy "Admins manage enquiries" on public.enquiries for all using (public.is_admin());
create policy "Admins manage leads" on public.leads for all using (public.is_admin());
create policy "Admins manage site_visits" on public.site_visits for all using (public.is_admin());
create policy "Admins manage settings" on public.business_settings for all using (public.is_admin());
create policy "Admins read audit_logs" on public.audit_logs for select using (public.is_admin());
