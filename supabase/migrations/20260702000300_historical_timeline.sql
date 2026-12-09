create table public.timeline_periods (
  id text primary key,
  name text not null,
  start_year integer not null,
  end_year integer not null,
  description text,
  display_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint timeline_period_year_order check (start_year <= end_year)
);

create table public.timeline_dynasties (
  id text primary key,
  name text not null,
  start_year integer not null,
  end_year integer not null,
  description text,
  display_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint timeline_dynasty_year_order check (start_year <= end_year)
);

create table public.timeline_rulers (
  id uuid primary key default gen_random_uuid(),
  dynasty_id text references public.timeline_dynasties(id) on delete set null,
  name text not null,
  reign_start integer,
  reign_end integer,
  biography text,
  achievements text,
  conflicts text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint timeline_ruler_reign_order check (
    reign_start is null or reign_end is null or reign_start <= reign_end
  )
);

alter table public.historical_events
  add column if not exists period_id text references public.timeline_periods(id) on delete set null,
  add column if not exists dynasty_id text references public.timeline_dynasties(id) on delete set null,
  add column if not exists ruler_id uuid references public.timeline_rulers(id) on delete set null,
  add column if not exists detailed_history text,
  add column if not exists historical_consequences text,
  add column if not exists date_dispute_note text;

create table public.timeline_personalities (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  role text,
  biography text,
  created_at timestamptz not null default now()
);

create table public.timeline_event_personalities (
  event_id uuid references public.historical_events(id) on delete cascade,
  personality_id uuid references public.timeline_personalities(id) on delete cascade,
  role_note text,
  primary key (event_id, personality_id)
);

create table public.timeline_monument_records (
  id uuid primary key default gen_random_uuid(),
  site_id uuid references public.heritage_sites(id) on delete cascade,
  event_id uuid references public.historical_events(id) on delete set null,
  record_type text not null check (record_type in ('construction','addition','restoration','repurposing')),
  date_label text not null,
  start_year integer,
  end_year integer,
  date_precision text not null check (date_precision in ('documented','approximate','unknown')),
  description text,
  created_at timestamptz not null default now(),
  constraint timeline_monument_record_year_order check (
    start_year is null or end_year is null or start_year <= end_year
  )
);

create table public.timeline_historical_maps (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  period_id text references public.timeline_periods(id) on delete set null,
  image_url text not null,
  map_type text not null check (map_type in ('authentic','reconstruction','illustration')),
  source_id uuid references public.heritage_sources(id) on delete set null,
  credit text,
  license_name text,
  license_url text,
  description text,
  created_at timestamptz not null default now()
);

create index timeline_periods_order_idx on public.timeline_periods(display_order);
create index timeline_dynasties_order_idx on public.timeline_dynasties(display_order);
create index timeline_events_period_idx on public.historical_events(period_id);
create index timeline_events_dynasty_idx on public.historical_events(dynasty_id);
create index timeline_events_status_idx on public.historical_events(content_status);
create index timeline_monument_records_site_idx on public.timeline_monument_records(site_id);
create index timeline_monument_records_year_idx on public.timeline_monument_records(start_year);

alter table public.timeline_periods enable row level security;
alter table public.timeline_dynasties enable row level security;
alter table public.timeline_rulers enable row level security;
alter table public.timeline_personalities enable row level security;
alter table public.timeline_event_personalities enable row level security;
alter table public.timeline_monument_records enable row level security;
alter table public.timeline_historical_maps enable row level security;

create policy "Published timeline periods are public" on public.timeline_periods
  for select using (true);
create policy "Published timeline dynasties are public" on public.timeline_dynasties
  for select using (true);
create policy "Published timeline rulers are public" on public.timeline_rulers
  for select using (true);
create policy "Published timeline personalities are public" on public.timeline_personalities
  for select using (true);
create policy "Published timeline relationships are public" on public.timeline_event_personalities
  for select using (true);
create policy "Published timeline monument records are public" on public.timeline_monument_records
  for select using (true);
create policy "Published timeline maps are public" on public.timeline_historical_maps
  for select using (true);

create policy "Editors can manage timeline periods" on public.timeline_periods
  for all using (public.has_role(auth.uid(), 'editor') or public.has_role(auth.uid(), 'admin'))
  with check (public.has_role(auth.uid(), 'editor') or public.has_role(auth.uid(), 'admin'));
create policy "Editors can manage timeline dynasties" on public.timeline_dynasties
  for all using (public.has_role(auth.uid(), 'editor') or public.has_role(auth.uid(), 'admin'))
  with check (public.has_role(auth.uid(), 'editor') or public.has_role(auth.uid(), 'admin'));
create policy "Editors can manage timeline rulers" on public.timeline_rulers
  for all using (public.has_role(auth.uid(), 'editor') or public.has_role(auth.uid(), 'admin'))
  with check (public.has_role(auth.uid(), 'editor') or public.has_role(auth.uid(), 'admin'));
create policy "Editors can manage timeline personalities" on public.timeline_personalities
  for all using (public.has_role(auth.uid(), 'editor') or public.has_role(auth.uid(), 'admin'))
  with check (public.has_role(auth.uid(), 'editor') or public.has_role(auth.uid(), 'admin'));
create policy "Editors can manage timeline relationships" on public.timeline_event_personalities
  for all using (public.has_role(auth.uid(), 'editor') or public.has_role(auth.uid(), 'admin'))
  with check (public.has_role(auth.uid(), 'editor') or public.has_role(auth.uid(), 'admin'));
create policy "Editors can manage timeline monument records" on public.timeline_monument_records
  for all using (public.has_role(auth.uid(), 'editor') or public.has_role(auth.uid(), 'admin'))
  with check (public.has_role(auth.uid(), 'editor') or public.has_role(auth.uid(), 'admin'));
create policy "Editors can manage timeline maps" on public.timeline_historical_maps
  for all using (public.has_role(auth.uid(), 'editor') or public.has_role(auth.uid(), 'admin'))
  with check (public.has_role(auth.uid(), 'editor') or public.has_role(auth.uid(), 'admin'));

insert into public.timeline_periods(id,name,start_year,end_year,description,display_order) values
  ('ancient','Ancient Delhi',-1000,1199,'Ancient and medieval settlement traditions.',1),
  ('sultanate','Delhi Sultanate',1206,1526,'Mamluk, Khalji, Tughlaq, Sayyid and Lodi rule.',2),
  ('mughal','Mughal Delhi',1526,1857,'Mughal fortresses, mosques, gardens and royal memorials.',3),
  ('late-colonial','Late Mughal and Colonial Delhi',1857,1911,'Colonial transformation after 1857.',4),
  ('new-delhi','New Delhi and the Independence Movement',1911,1947,'Imperial planning and the independence movement.',5),
  ('independent','Independent India',1947,2026,'Republican Delhi and national institutions.',6)
on conflict (id) do update set name=excluded.name, start_year=excluded.start_year, end_year=excluded.end_year, description=excluded.description, display_order=excluded.display_order;

insert into public.timeline_dynasties(id,name,start_year,end_year,description,display_order) values
  ('mamluk','Mamluk dynasty',1206,1290,'Founders of the Delhi Sultanate.',1),
  ('khalji','Khalji dynasty',1290,1320,'Early Sultanate expansion and Siri.',2),
  ('tughlaq','Tughlaq dynasty',1320,1413,'Tughlaqabad and Firozabad.',3),
  ('sayyid','Sayyid dynasty',1414,1451,'Sayyid-period Delhi.',4),
  ('lodi','Lodi dynasty',1451,1526,'Late-Sultanate Delhi architecture.',5),
  ('sur','Sur dynasty',1540,1555,'Sher Shah Suri and Sur-period fortification.',6),
  ('mughal','Mughal dynasty',1526,1857,'Mughal imperial Delhi.',7),
  ('british','British colonial administration',1858,1947,'Colonial Delhi and New Delhi.',8),
  ('independent','Independent India',1947,2026,'Republican Delhi.',9)
on conflict (id) do update set name=excluded.name, start_year=excluded.start_year, end_year=excluded.end_year, description=excluded.description, display_order=excluded.display_order;
