create table if not exists public.comparison_periods (
  id uuid primary key default gen_random_uuid(),
  site_id uuid not null references public.heritage_sites(id) on delete cascade,
  name text not null,
  sort_order integer not null default 0,
  date_label text,
  description text,
  created_at timestamptz not null default now()
);

alter table public.historical_comparisons
  add column slug text,
  add column title text,
  add column summary text,
  add column transformation_story text,
  alter column historical_image_id drop not null,
  alter column current_image_id drop not null,
  alter column historical_date_label drop not null,
  alter column current_date_label drop not null,
  alter column historical_explanation drop not null;

update public.historical_comparisons c
set slug = s.slug || '-' || replace(c.id::text, '-', ''),
    title = s.name
from public.heritage_sites s
where s.id = c.site_id;

alter table public.historical_comparisons
  alter column slug set not null,
  alter column title set not null;

create unique index historical_comparisons_slug_key
  on public.historical_comparisons (slug);
create unique index historical_comparisons_site_id_key
  on public.historical_comparisons (site_id);

create table public.historical_image_sources (
  id uuid primary key default gen_random_uuid(),
  archive_name text,
  collection_name text,
  original_title text,
  original_url text,
  copyright_holder text,
  copyright_notice text,
  licence_name text,
  licence_url text,
  verification_status text not null default 'unverified'
    check (verification_status in ('unverified','verified','rejected')),
  created_at timestamptz not null default now()
);

create table public.comparison_images (
  id uuid primary key default gen_random_uuid(),
  comparison_id uuid not null references public.historical_comparisons(id) on delete cascade,
  period_id uuid references public.comparison_periods(id) on delete set null,
  image_kind text not null check (image_kind in ('historical','present','illustration','map','reconstruction')),
  image_url text not null,
  alt_text text not null,
  date_label text,
  photograph_date date,
  location_note text,
  caption text,
  photographer text,
  source_id uuid references public.historical_image_sources(id) on delete restrict,
  sort_order integer not null default 0,
  display_status text not null default 'draft'
    check (display_status in ('draft','review','published','archived')),
  created_at timestamptz not null default now()
);

create table public.present_day_images (
  id uuid primary key default gen_random_uuid(),
  comparison_id uuid not null references public.historical_comparisons(id) on delete cascade,
  image_url text not null,
  alt_text text not null,
  photograph_date date,
  photographer text,
  viewpoint text,
  description text,
  source_id uuid references public.historical_image_sources(id) on delete restrict,
  display_status text not null default 'draft'
    check (display_status in ('draft','review','published','archived')),
  created_at timestamptz not null default now()
);

create table public.image_credits (
  id uuid primary key default gen_random_uuid(),
  image_id uuid not null references public.comparison_images(id) on delete cascade,
  credited_name text not null,
  attribution_text text,
  created_at timestamptz not null default now()
);

create table public.image_licences (
  id uuid primary key default gen_random_uuid(),
  source_id uuid not null references public.historical_image_sources(id) on delete cascade,
  licence_name text not null,
  licence_url text,
  redistribution_allowed boolean not null default false,
  download_allowed boolean not null default false,
  attribution_required boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.image_permissions (
  id uuid primary key default gen_random_uuid(),
  image_id uuid not null references public.comparison_images(id) on delete cascade,
  display_permission boolean not null default false,
  download_permission boolean not null default false,
  redistribute_permission boolean not null default false,
  permission_note text,
  granted_by text,
  granted_at date,
  created_at timestamptz not null default now()
);

create table public.comparison_annotations (
  id uuid primary key default gen_random_uuid(),
  comparison_id uuid not null references public.historical_comparisons(id) on delete cascade,
  image_id uuid references public.comparison_images(id) on delete cascade,
  label text not null,
  description text,
  x_position double precision,
  y_position double precision,
  created_at timestamptz not null default now()
);

create table public.transformation_stories (
  id uuid primary key default gen_random_uuid(),
  comparison_id uuid not null references public.historical_comparisons(id) on delete cascade,
  category text not null,
  title text not null,
  story text not null,
  display_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table public.restoration_records (
  id uuid primary key default gen_random_uuid(),
  comparison_id uuid not null references public.historical_comparisons(id) on delete cascade,
  title text not null,
  date_label text,
  start_year integer,
  end_year integer,
  organisation text,
  description text,
  source_id uuid references public.historical_image_sources(id) on delete restrict,
  created_at timestamptz not null default now()
);

create table public.comparison_events (
  id uuid primary key default gen_random_uuid(),
  comparison_id uuid not null references public.historical_comparisons(id) on delete cascade,
  timeline_event_id uuid references public.historical_events(id) on delete set null,
  title text not null,
  date_label text,
  description text,
  created_at timestamptz not null default now()
);

create table public.image_viewpoints (
  id uuid primary key default gen_random_uuid(),
  image_id uuid not null references public.comparison_images(id) on delete cascade,
  latitude double precision,
  longitude double precision,
  bearing double precision,
  camera_height double precision,
  alignment_notes text,
  created_at timestamptz not null default now()
);

create index comparison_images_comparison_idx on public.comparison_images(comparison_id);
create index present_day_images_comparison_idx on public.present_day_images(comparison_id);
create index transformation_stories_comparison_idx on public.transformation_stories(comparison_id);
create index restoration_records_comparison_idx on public.restoration_records(comparison_id);

alter table public.historical_comparisons enable row level security;
alter table public.comparison_periods enable row level security;
alter table public.historical_image_sources enable row level security;
alter table public.comparison_images enable row level security;
alter table public.present_day_images enable row level security;
alter table public.image_credits enable row level security;
alter table public.image_licences enable row level security;
alter table public.image_permissions enable row level security;
alter table public.comparison_annotations enable row level security;
alter table public.transformation_stories enable row level security;
alter table public.restoration_records enable row level security;
alter table public.comparison_events enable row level security;
alter table public.image_viewpoints enable row level security;

create policy "Published comparisons are public" on public.historical_comparisons for select using (content_status='published');
create policy "Published comparison periods are public" on public.comparison_periods
  for select using (exists (
    select 1
    from public.historical_comparisons c
    where c.site_id=comparison_periods.site_id
      and c.content_status='published'
  ));
create policy "Verified image sources are public" on public.historical_image_sources for select using (verification_status='verified');
create policy "Published comparison images are public" on public.comparison_images for select using (display_status='published');
create policy "Published present images are public" on public.present_day_images for select using (display_status='published');
create policy "Public image credits" on public.image_credits for select using (exists (select 1 from public.comparison_images i where i.id=image_credits.image_id and i.display_status='published'));
create policy "Public licences" on public.image_licences for select using (true);
create policy "Public permissions" on public.image_permissions for select using (exists (select 1 from public.comparison_images i where i.id=image_permissions.image_id and i.display_status='published'));
create policy "Published annotations" on public.comparison_annotations for select using (exists (select 1 from public.historical_comparisons c where c.id=comparison_annotations.comparison_id and c.content_status='published'));
create policy "Published stories" on public.transformation_stories for select using (exists (select 1 from public.historical_comparisons c where c.id=transformation_stories.comparison_id and c.content_status='published'));
create policy "Published restorations" on public.restoration_records for select using (exists (select 1 from public.historical_comparisons c where c.id=restoration_records.comparison_id and c.content_status='published'));
create policy "Published comparison events" on public.comparison_events for select using (exists (select 1 from public.historical_comparisons c where c.id=comparison_events.comparison_id and c.content_status='published'));
create policy "Published viewpoints" on public.image_viewpoints for select using (exists (select 1 from public.comparison_images i where i.id=image_viewpoints.image_id and i.display_status='published'));

create policy "Admins manage comparisons" on public.historical_comparisons
  for all using (public.has_role(auth.uid(),'admin') or public.has_role(auth.uid(),'editor'))
  with check (public.has_role(auth.uid(),'admin') or public.has_role(auth.uid(),'editor'));
create policy "Admins manage comparison periods" on public.comparison_periods
  for all using (public.has_role(auth.uid(),'admin') or public.has_role(auth.uid(),'editor'))
  with check (public.has_role(auth.uid(),'admin') or public.has_role(auth.uid(),'editor'));
create policy "Admins manage sources" on public.historical_image_sources
  for all using (public.has_role(auth.uid(),'admin') or public.has_role(auth.uid(),'editor'))
  with check (public.has_role(auth.uid(),'admin') or public.has_role(auth.uid(),'editor'));
create policy "Admins manage comparison images" on public.comparison_images
  for all using (public.has_role(auth.uid(),'admin') or public.has_role(auth.uid(),'editor'))
  with check (public.has_role(auth.uid(),'admin') or public.has_role(auth.uid(),'editor'));
create policy "Admins manage present images" on public.present_day_images
  for all using (public.has_role(auth.uid(),'admin') or public.has_role(auth.uid(),'editor'))
  with check (public.has_role(auth.uid(),'admin') or public.has_role(auth.uid(),'editor'));
create policy "Admins manage credits" on public.image_credits
  for all using (public.has_role(auth.uid(),'admin') or public.has_role(auth.uid(),'editor'))
  with check (public.has_role(auth.uid(),'admin') or public.has_role(auth.uid(),'editor'));
create policy "Admins manage licences" on public.image_licences
  for all using (public.has_role(auth.uid(),'admin') or public.has_role(auth.uid(),'editor'))
  with check (public.has_role(auth.uid(),'admin') or public.has_role(auth.uid(),'editor'));
create policy "Admins manage permissions" on public.image_permissions
  for all using (public.has_role(auth.uid(),'admin') or public.has_role(auth.uid(),'editor'))
  with check (public.has_role(auth.uid(),'admin') or public.has_role(auth.uid(),'editor'));
create policy "Admins manage annotations" on public.comparison_annotations
  for all using (public.has_role(auth.uid(),'admin') or public.has_role(auth.uid(),'editor'))
  with check (public.has_role(auth.uid(),'admin') or public.has_role(auth.uid(),'editor'));
create policy "Admins manage stories" on public.transformation_stories
  for all using (public.has_role(auth.uid(),'admin') or public.has_role(auth.uid(),'editor'))
  with check (public.has_role(auth.uid(),'admin') or public.has_role(auth.uid(),'editor'));
create policy "Admins manage restorations" on public.restoration_records
  for all using (public.has_role(auth.uid(),'admin') or public.has_role(auth.uid(),'editor'))
  with check (public.has_role(auth.uid(),'admin') or public.has_role(auth.uid(),'editor'));
create policy "Admins manage comparison events" on public.comparison_events
  for all using (public.has_role(auth.uid(),'admin') or public.has_role(auth.uid(),'editor'))
  with check (public.has_role(auth.uid(),'admin') or public.has_role(auth.uid(),'editor'));
create policy "Admins manage viewpoints" on public.image_viewpoints
  for all using (public.has_role(auth.uid(),'admin') or public.has_role(auth.uid(),'editor'))
  with check (public.has_role(auth.uid(),'admin') or public.has_role(auth.uid(),'editor'));
