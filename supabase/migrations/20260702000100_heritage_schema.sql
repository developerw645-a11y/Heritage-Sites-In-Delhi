create extension if not exists vector with schema extensions;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create table public.user_roles (
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null check (role in ('admin', 'editor', 'moderator')),
  created_at timestamptz not null default now(),
  primary key (user_id, role)
);

create or replace function public.has_role(target_user_id uuid, required_role text)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.user_roles
    where user_id = target_user_id
      and role = required_role
  );
$$;

create table public.heritage_sources (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  publisher text,
  url text not null unique,
  source_type text not null default 'reference'
    check (source_type in ('government', 'unesco', 'academic', 'museum', 'archive', 'reference', 'image')),
  access_note text,
  checked_at date,
  created_at timestamptz not null default now()
);

create table public.heritage_sites (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  site_type text not null,
  summary text,
  historical_period text,
  dynasty text,
  construction_period text,
  founder_or_patron text,
  architect text,
  address text,
  latitude double precision,
  longitude double precision,
  introduction text,
  detailed_history text,
  historical_significance text,
  architectural_style text,
  construction_materials text,
  inscriptions_and_decoration text,
  conservation_history text,
  current_condition text,
  unesco_status text not null default 'unknown'
    check (unesco_status in ('inscribed', 'not_inscribed', 'unknown')),
  content_status text not null default 'draft'
    check (content_status in ('draft', 'review', 'published', 'archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint heritage_sites_latitude_range check (
    latitude is null or latitude between -90 and 90
  ),
  constraint heritage_sites_longitude_range check (
    longitude is null or longitude between -180 and 180
  ),
  constraint heritage_sites_coordinates_pair check (
    (latitude is null) = (longitude is null)
  ),
  constraint heritage_sites_name_length check (char_length(name) between 1 and 160)
);

create table public.site_sources (
  site_id uuid not null references public.heritage_sites(id) on delete cascade,
  source_id uuid not null references public.heritage_sources(id) on delete restrict,
  note text,
  primary key (site_id, source_id)
);

create table public.site_images (
  id uuid primary key default gen_random_uuid(),
  site_id uuid not null references public.heritage_sites(id) on delete cascade,
  source_id uuid references public.heritage_sources(id) on delete restrict,
  image_url text not null,
  alt_text text not null,
  creator_credit text,
  license_name text,
  license_url text,
  image_kind text not null default 'current'
    check (image_kind in ('current', 'historical', 'illustration', 'reconstruction')),
  permission_status text not null default 'unverified'
    check (permission_status in ('unverified', 'verified', 'permission_required')),
  captured_on date,
  display_order integer not null default 0,
  created_at timestamptz not null default now(),
  constraint site_images_order_nonnegative check (display_order >= 0)
);

create table public.historical_events (
  id uuid primary key default gen_random_uuid(),
  site_id uuid references public.heritage_sites(id) on delete set null,
  title text not null,
  description text not null,
  date_label text not null,
  start_year integer,
  end_year integer,
  date_precision text not null default 'unknown'
    check (date_precision in ('exact', 'approximate', 'range', 'unknown')),
  event_type text not null default 'historical'
    check (event_type in ('construction', 'ruler', 'dynasty', 'event', 'conservation', 'historical')),
  content_status text not null default 'draft'
    check (content_status in ('draft', 'review', 'published', 'archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint historical_events_year_order check (
    start_year is null or end_year is null or start_year <= end_year
  )
);

create table public.event_sources (
  event_id uuid not null references public.historical_events(id) on delete cascade,
  source_id uuid not null references public.heritage_sources(id) on delete restrict,
  note text,
  primary key (event_id, source_id)
);

create table public.architecture_details (
  id uuid primary key default gen_random_uuid(),
  site_id uuid not null references public.heritage_sites(id) on delete cascade,
  feature_name text not null,
  description text not null,
  materials text,
  image_id uuid references public.site_images(id) on delete set null,
  content_status text not null default 'draft'
    check (content_status in ('draft', 'review', 'published', 'archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.architecture_sources (
  architecture_detail_id uuid not null references public.architecture_details(id) on delete cascade,
  source_id uuid not null references public.heritage_sources(id) on delete restrict,
  note text,
  primary key (architecture_detail_id, source_id)
);

create table public.site_stories (
  id uuid primary key default gen_random_uuid(),
  site_id uuid not null references public.heritage_sites(id) on delete cascade,
  title text not null,
  body text not null,
  story_kind text not null default 'documented'
    check (story_kind in ('documented', 'interpretation', 'legend')),
  content_status text not null default 'draft'
    check (content_status in ('draft', 'review', 'published', 'archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.story_sources (
  story_id uuid not null references public.site_stories(id) on delete cascade,
  source_id uuid not null references public.heritage_sources(id) on delete restrict,
  note text,
  primary key (story_id, source_id)
);

create table public.historical_comparisons (
  id uuid primary key default gen_random_uuid(),
  site_id uuid not null references public.heritage_sites(id) on delete cascade,
  historical_image_id uuid not null references public.site_images(id) on delete restrict,
  current_image_id uuid not null references public.site_images(id) on delete restrict,
  historical_date_label text not null,
  current_date_label text not null,
  historical_explanation text not null,
  architecture_comparison text,
  urban_development_comparison text,
  content_status text not null default 'draft'
    check (content_status in ('draft', 'review', 'published', 'archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.comparison_sources (
  comparison_id uuid not null references public.historical_comparisons(id) on delete cascade,
  source_id uuid not null references public.heritage_sources(id) on delete restrict,
  note text,
  primary key (comparison_id, source_id)
);

create table public.visitor_information (
  id uuid primary key default gen_random_uuid(),
  site_id uuid not null references public.heritage_sites(id) on delete cascade,
  information_type text not null
    check (information_type in ('opening_hours', 'ticket', 'accessibility', 'photography', 'guidelines', 'transport', 'contact')),
  value text not null,
  source_id uuid references public.heritage_sources(id) on delete restrict,
  last_verified_at date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (site_id, information_type)
);

create table public.visitor_information_sources (
  visitor_information_id uuid not null references public.visitor_information(id) on delete cascade,
  source_id uuid not null references public.heritage_sources(id) on delete restrict,
  note text,
  primary key (visitor_information_id, source_id)
);

create table public.saved_sites (
  user_id uuid not null references auth.users(id) on delete cascade,
  site_id uuid not null references public.heritage_sites(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, site_id)
);

create table public.user_notes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  site_id uuid not null references public.heritage_sites(id) on delete cascade,
  title text,
  body text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.travel_journals (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  body text not null default '',
  visited_on date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint travel_journals_title_length check (char_length(title) between 1 and 120)
);

create table public.quiz_questions (
  id uuid primary key default gen_random_uuid(),
  site_id uuid references public.heritage_sites(id) on delete set null,
  question text not null,
  options jsonb not null,
  difficulty text not null default 'beginner'
    check (difficulty in ('beginner', 'intermediate', 'advanced')),
  explanation text not null,
  source_id uuid references public.heritage_sources(id) on delete restrict,
  content_status text not null default 'draft'
    check (content_status in ('draft', 'review', 'published', 'archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint quiz_questions_options_array check (
    jsonb_typeof(options) = 'array' and jsonb_array_length(options) between 2 and 8
  )
);

create table public.quiz_answer_keys (
  question_id uuid primary key references public.quiz_questions(id) on delete cascade,
  correct_option_index integer not null check (correct_option_index >= 0),
  created_at timestamptz not null default now()
);

create table public.quiz_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  score integer not null check (score >= 0),
  maximum_score integer not null check (maximum_score > 0),
  question_count integer not null check (question_count > 0),
  answers jsonb not null,
  completed_at timestamptz not null default now(),
  constraint quiz_attempts_score_range check (score <= maximum_score),
  constraint quiz_attempts_answers_array check (jsonb_typeof(answers) = 'array')
);

create table public.heritage_routes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  preferred_era text,
  travel_mode text not null default 'walking'
    check (travel_mode in ('walking', 'driving', 'transit', 'unspecified')),
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint heritage_routes_title_length check (char_length(title) between 1 and 120)
);

create table public.route_sites (
  route_id uuid not null references public.heritage_routes(id) on delete cascade,
  site_id uuid not null references public.heritage_sites(id) on delete cascade,
  position integer not null check (position >= 0),
  planned_duration_minutes integer check (planned_duration_minutes > 0),
  primary key (route_id, site_id),
  unique (route_id, position)
);

create table public.offline_download_records (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  site_id uuid not null references public.heritage_sites(id) on delete cascade,
  content_version text not null,
  downloaded_at timestamptz not null default now(),
  last_synced_at timestamptz,
  device_label text not null default 'default',
  unique (user_id, site_id, device_label)
);

create table public.community_posts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  site_id uuid references public.heritage_sites(id) on delete set null,
  title text not null,
  body text not null,
  location_description text,
  moderation_status text not null default 'pending'
    check (moderation_status in ('pending', 'published', 'rejected', 'removed')),
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint community_posts_title_length check (char_length(title) between 1 and 160)
);

create table public.community_post_locations (
  post_id uuid primary key references public.community_posts(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  latitude double precision not null check (latitude between -90 and 90),
  longitude double precision not null check (longitude between -180 and 180),
  precision_label text not null default 'user-provided'
    check (precision_label in ('approximate', 'user-provided')),
  created_at timestamptz not null default now()
);

create table public.community_photos (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.community_posts(id) on delete cascade,
  storage_path text not null unique,
  alt_text text not null,
  creator_credit text,
  license_note text,
  moderation_status text not null default 'pending'
    check (moderation_status in ('pending', 'approved', 'rejected', 'removed')),
  created_at timestamptz not null default now()
);

create table public.community_comments (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.community_posts(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  body text not null,
  moderation_status text not null default 'pending'
    check (moderation_status in ('pending', 'published', 'rejected', 'removed')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint community_comments_body_length check (char_length(body) between 1 and 3000)
);

create table public.community_post_likes (
  post_id uuid not null references public.community_posts(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (post_id, user_id)
);

create table public.community_reports (
  id uuid primary key default gen_random_uuid(),
  reporter_id uuid not null references auth.users(id) on delete cascade,
  post_id uuid references public.community_posts(id) on delete cascade,
  comment_id uuid references public.community_comments(id) on delete cascade,
  reason text not null,
  details text,
  status text not null default 'open'
    check (status in ('open', 'reviewing', 'resolved', 'dismissed')),
  created_at timestamptz not null default now(),
  resolved_at timestamptz,
  constraint community_reports_one_target check (
    (post_id is not null) <> (comment_id is not null)
  ),
  constraint community_reports_reason_length check (char_length(reason) between 1 and 1200)
);

create table public.ai_conversations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text,
  language_code text not null default 'en',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.ai_messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.ai_conversations(id) on delete cascade,
  role text not null check (role in ('user', 'assistant', 'system')),
  content text not null,
  citations jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

create table public.knowledge_documents (
  id uuid primary key default gen_random_uuid(),
  source_id uuid not null references public.heritage_sources(id) on delete restrict,
  site_id uuid references public.heritage_sites(id) on delete set null,
  title text not null,
  body text not null,
  chunk_index integer not null default 0 check (chunk_index >= 0),
  embedding extensions.vector,
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (source_id, chunk_index)
);

create index heritage_sites_status_name_idx
  on public.heritage_sites (content_status, name);
create index heritage_sites_period_idx
  on public.heritage_sites (historical_period);
create index heritage_sites_dynasty_idx
  on public.heritage_sites (dynasty);
create index historical_events_site_year_idx
  on public.historical_events (site_id, start_year);
create index site_images_site_order_idx
  on public.site_images (site_id, display_order);
create index visitor_information_site_type_idx
  on public.visitor_information (site_id, information_type);
create index saved_sites_user_created_idx
  on public.saved_sites (user_id, created_at desc);

create index user_notes_user_site_idx
  on public.user_notes (user_id, site_id);
create index quiz_attempts_user_completed_idx
  on public.quiz_attempts (user_id, completed_at desc);
create index routes_user_updated_idx
  on public.heritage_routes (user_id, updated_at desc);
create index community_posts_status_created_idx
  on public.community_posts (moderation_status, created_at desc);
create index community_comments_post_status_idx
  on public.community_comments (post_id, moderation_status, created_at);
create index community_reports_status_created_idx
  on public.community_reports (status, created_at);
create index ai_conversations_user_updated_idx
  on public.ai_conversations (user_id, updated_at desc);
create index ai_messages_conversation_created_idx
  on public.ai_messages (conversation_id, created_at);
create index knowledge_documents_site_idx
  on public.knowledge_documents (site_id, published);

create trigger heritage_sites_set_updated_at
before update on public.heritage_sites
for each row execute function public.set_updated_at();
create trigger historical_events_set_updated_at
before update on public.historical_events
for each row execute function public.set_updated_at();
create trigger architecture_details_set_updated_at
before update on public.architecture_details
for each row execute function public.set_updated_at();
create trigger site_stories_set_updated_at
before update on public.site_stories
for each row execute function public.set_updated_at();
create trigger historical_comparisons_set_updated_at
before update on public.historical_comparisons
for each row execute function public.set_updated_at();
create trigger visitor_information_set_updated_at
before update on public.visitor_information
for each row execute function public.set_updated_at();
create trigger user_notes_set_updated_at
before update on public.user_notes
for each row execute function public.set_updated_at();
create trigger travel_journals_set_updated_at
before update on public.travel_journals
for each row execute function public.set_updated_at();
create trigger quiz_questions_set_updated_at
before update on public.quiz_questions
for each row execute function public.set_updated_at();
create trigger heritage_routes_set_updated_at
before update on public.heritage_routes
for each row execute function public.set_updated_at();
create trigger community_posts_set_updated_at
before update on public.community_posts
for each row execute function public.set_updated_at();
create trigger community_comments_set_updated_at
before update on public.community_comments
for each row execute function public.set_updated_at();
create trigger ai_conversations_set_updated_at
before update on public.ai_conversations
for each row execute function public.set_updated_at();
create trigger knowledge_documents_set_updated_at
before update on public.knowledge_documents
for each row execute function public.set_updated_at();

alter table public.user_roles enable row level security;
alter table public.heritage_sources enable row level security;
alter table public.heritage_sites enable row level security;
alter table public.site_sources enable row level security;
alter table public.site_images enable row level security;
alter table public.historical_events enable row level security;
alter table public.event_sources enable row level security;
alter table public.architecture_details enable row level security;
alter table public.architecture_sources enable row level security;
alter table public.site_stories enable row level security;
alter table public.story_sources enable row level security;
alter table public.historical_comparisons enable row level security;
alter table public.comparison_sources enable row level security;
alter table public.visitor_information enable row level security;
alter table public.visitor_information_sources enable row level security;
alter table public.saved_sites enable row level security;
alter table public.user_notes enable row level security;
alter table public.travel_journals enable row level security;
alter table public.quiz_questions enable row level security;
alter table public.quiz_answer_keys enable row level security;
alter table public.quiz_attempts enable row level security;
alter table public.heritage_routes enable row level security;
alter table public.route_sites enable row level security;
alter table public.offline_download_records enable row level security;
alter table public.community_posts enable row level security;
alter table public.community_post_locations enable row level security;
alter table public.community_photos enable row level security;
alter table public.community_comments enable row level security;
alter table public.community_post_likes enable row level security;
alter table public.community_reports enable row level security;
alter table public.ai_conversations enable row level security;
alter table public.ai_messages enable row level security;
alter table public.knowledge_documents enable row level security;

create policy "Users read their own role assignments"
on public.user_roles for select to authenticated
using (user_id = (select auth.uid()));
create policy "Admins manage role assignments"
on public.user_roles for all to authenticated
using (public.has_role((select auth.uid()), 'admin'))
with check (public.has_role((select auth.uid()), 'admin'));

create policy "Public can read published sources"
on public.heritage_sources for select to anon, authenticated
using (
  exists (
    select 1 from public.site_sources ss
    join public.heritage_sites hs on hs.id = ss.site_id
    where ss.source_id = heritage_sources.id and hs.content_status = 'published'
  )
  or exists (
    select 1 from public.event_sources es
    join public.historical_events e on e.id = es.event_id
    where es.source_id = heritage_sources.id and e.content_status = 'published'
  )
  or exists (
    select 1 from public.architecture_sources ars
    join public.architecture_details a on a.id = ars.architecture_detail_id
    where ars.source_id = heritage_sources.id and a.content_status = 'published'
  )
  or exists (
    select 1 from public.story_sources sts
    join public.site_stories st on st.id = sts.story_id
    where sts.source_id = heritage_sources.id and st.content_status = 'published'
  )
  or exists (
    select 1 from public.comparison_sources cs
    join public.historical_comparisons c on c.id = cs.comparison_id
    where cs.source_id = heritage_sources.id and c.content_status = 'published'
  )
  or exists (
    select 1 from public.visitor_information_sources vis
    join public.visitor_information vi on vi.id = vis.visitor_information_id
    join public.heritage_sites hs on hs.id = vi.site_id
    where vis.source_id = heritage_sources.id and hs.content_status = 'published'
  )
);
create policy "Admins manage heritage sources"
on public.heritage_sources for all to authenticated
using (public.has_role((select auth.uid()), 'admin'))
with check (public.has_role((select auth.uid()), 'admin'));

create policy "Public can read published sites"
on public.heritage_sites for select to anon, authenticated
using (content_status = 'published');
create policy "Content staff manage sites"
on public.heritage_sites for all to authenticated
using (
  public.has_role((select auth.uid()), 'admin')
  or public.has_role((select auth.uid()), 'editor')
)
with check (
  public.has_role((select auth.uid()), 'admin')
  or public.has_role((select auth.uid()), 'editor')
);

create policy "Public can read sources for published sites"
on public.site_sources for select to anon, authenticated
using (
  exists (
    select 1 from public.heritage_sites hs
    where hs.id = site_id and hs.content_status = 'published'
  )
);
create policy "Admins manage site source links"
on public.site_sources for all to authenticated
using (public.has_role((select auth.uid()), 'admin') or public.has_role((select auth.uid()), 'editor'))
with check (public.has_role((select auth.uid()), 'admin') or public.has_role((select auth.uid()), 'editor'));

create policy "Public can read permitted images for published sites"
on public.site_images for select to anon, authenticated
using (
  permission_status = 'verified'
  and exists (
    select 1 from public.heritage_sites hs
    where hs.id = site_id and hs.content_status = 'published'
  )
);
create policy "Content staff manage site images"
on public.site_images for all to authenticated
using (public.has_role((select auth.uid()), 'admin') or public.has_role((select auth.uid()), 'editor'))
with check (public.has_role((select auth.uid()), 'admin') or public.has_role((select auth.uid()), 'editor'));

create policy "Public can read published historical events"
on public.historical_events for select to anon, authenticated
using (content_status = 'published');
create policy "Content staff manage historical events"
on public.historical_events for all to authenticated
using (public.has_role((select auth.uid()), 'admin') or public.has_role((select auth.uid()), 'editor'))
with check (public.has_role((select auth.uid()), 'admin') or public.has_role((select auth.uid()), 'editor'));
create policy "Public can read sources for published events"
on public.event_sources for select to anon, authenticated
using (exists (select 1 from public.historical_events e where e.id = event_id and e.content_status = 'published'));
create policy "Content staff manage event sources"
on public.event_sources for all to authenticated
using (public.has_role((select auth.uid()), 'admin') or public.has_role((select auth.uid()), 'editor'))
with check (public.has_role((select auth.uid()), 'admin') or public.has_role((select auth.uid()), 'editor'));

create policy "Public can read published architecture details"
on public.architecture_details for select to anon, authenticated
using (content_status = 'published');
create policy "Content staff manage architecture details"
on public.architecture_details for all to authenticated
using (public.has_role((select auth.uid()), 'admin') or public.has_role((select auth.uid()), 'editor'))
with check (public.has_role((select auth.uid()), 'admin') or public.has_role((select auth.uid()), 'editor'));
create policy "Public can read published architecture sources"
on public.architecture_sources for select to anon, authenticated
using (exists (
  select 1 from public.architecture_details a
  where a.id = architecture_detail_id and a.content_status = 'published'
));
create policy "Content staff manage architecture sources"
on public.architecture_sources for all to authenticated
using (public.has_role((select auth.uid()), 'admin') or public.has_role((select auth.uid()), 'editor'))
with check (public.has_role((select auth.uid()), 'admin') or public.has_role((select auth.uid()), 'editor'));

create policy "Public can read published stories"
on public.site_stories for select to anon, authenticated
using (content_status = 'published');
create policy "Content staff manage stories"
on public.site_stories for all to authenticated
using (public.has_role((select auth.uid()), 'admin') or public.has_role((select auth.uid()), 'editor'))
with check (public.has_role((select auth.uid()), 'admin') or public.has_role((select auth.uid()), 'editor'));
create policy "Public can read sources for published stories"
on public.story_sources for select to anon, authenticated
using (exists (select 1 from public.site_stories s where s.id = story_id and s.content_status = 'published'));
create policy "Content staff manage story sources"
on public.story_sources for all to authenticated
using (public.has_role((select auth.uid()), 'admin') or public.has_role((select auth.uid()), 'editor'))
with check (public.has_role((select auth.uid()), 'admin') or public.has_role((select auth.uid()), 'editor'));

create policy "Public can read published comparisons"
on public.historical_comparisons for select to anon, authenticated
using (content_status = 'published');
create policy "Content staff manage comparisons"
on public.historical_comparisons for all to authenticated
using (public.has_role((select auth.uid()), 'admin') or public.has_role((select auth.uid()), 'editor'))
with check (public.has_role((select auth.uid()), 'admin') or public.has_role((select auth.uid()), 'editor'));
create policy "Public can read published comparison sources"
on public.comparison_sources for select to anon, authenticated
using (exists (
  select 1 from public.historical_comparisons c
  where c.id = comparison_id and c.content_status = 'published'
));
create policy "Content staff manage comparison sources"
on public.comparison_sources for all to authenticated
using (public.has_role((select auth.uid()), 'admin') or public.has_role((select auth.uid()), 'editor'))
with check (public.has_role((select auth.uid()), 'admin') or public.has_role((select auth.uid()), 'editor'));

create policy "Public can read visitor info for published sites"
on public.visitor_information for select to anon, authenticated
using (exists (
  select 1 from public.heritage_sites hs
  where hs.id = site_id and hs.content_status = 'published'
));
create policy "Content staff manage visitor information"
on public.visitor_information for all to authenticated
using (public.has_role((select auth.uid()), 'admin') or public.has_role((select auth.uid()), 'editor'))
with check (public.has_role((select auth.uid()), 'admin') or public.has_role((select auth.uid()), 'editor'));
create policy "Public can read published visitor information sources"
on public.visitor_information_sources for select to anon, authenticated
using (exists (
  select 1 from public.visitor_information vi
  join public.heritage_sites hs on hs.id = vi.site_id
  where vi.id = visitor_information_id and hs.content_status = 'published'
));
create policy "Content staff manage visitor info sources"
on public.visitor_information_sources for all to authenticated
using (public.has_role((select auth.uid()), 'admin') or public.has_role((select auth.uid()), 'editor'))
with check (public.has_role((select auth.uid()), 'admin') or public.has_role((select auth.uid()), 'editor'));

create policy "Users manage their saved sites"
on public.saved_sites for all to authenticated
using (user_id = (select auth.uid()))
with check (user_id = (select auth.uid()));
create policy "Users manage their notes"
on public.user_notes for all to authenticated
using (user_id = (select auth.uid()))
with check (user_id = (select auth.uid()));
create policy "Users manage their travel journals"
on public.travel_journals for all to authenticated
using (user_id = (select auth.uid()))
with check (user_id = (select auth.uid()));

create policy "Public can read published quiz questions"
on public.quiz_questions for select to anon, authenticated
using (content_status = 'published');
create policy "Content staff manage quiz questions"
on public.quiz_questions for all to authenticated
using (public.has_role((select auth.uid()), 'admin') or public.has_role((select auth.uid()), 'editor'))
with check (public.has_role((select auth.uid()), 'admin') or public.has_role((select auth.uid()), 'editor'));
create policy "Only admins manage answer keys"
on public.quiz_answer_keys for all to authenticated
using (public.has_role((select auth.uid()), 'admin'))
with check (public.has_role((select auth.uid()), 'admin'));
create policy "Users read their quiz attempts"
on public.quiz_attempts for select to authenticated
using (user_id = (select auth.uid()));
create policy "Users manage their routes"
on public.heritage_routes for all to authenticated
using (user_id = (select auth.uid()))
with check (user_id = (select auth.uid()));
create policy "Users manage route sites through owned routes"
on public.route_sites for all to authenticated
using (exists (
  select 1 from public.heritage_routes r
  where r.id = route_id and r.user_id = (select auth.uid())
))
with check (exists (
  select 1 from public.heritage_routes r
  where r.id = route_id and r.user_id = (select auth.uid())
));

create policy "Users manage their offline download records"
on public.offline_download_records for all to authenticated
using (user_id = (select auth.uid()))
with check (user_id = (select auth.uid()));

create policy "Public can read published community posts"
on public.community_posts for select to anon, authenticated
using (moderation_status = 'published');
create policy "Authors and moderators read pending community posts"
on public.community_posts for select to authenticated
using (
  user_id = (select auth.uid())
  or public.has_role((select auth.uid()), 'moderator')
  or public.has_role((select auth.uid()), 'admin')
);
create policy "Public can read approved photos on published posts"
on public.community_photos for select to anon
using (
  moderation_status = 'approved'
  and exists (
    select 1 from public.community_posts p
    where p.id = post_id and p.moderation_status = 'published'
  )
);
create policy "Users submit pending community posts"
on public.community_posts for insert to authenticated
with check (user_id = (select auth.uid()) and moderation_status = 'pending');
create policy "Authors update pending posts and moderators manage posts"
on public.community_posts for update to authenticated
using (
  (user_id = (select auth.uid()) and moderation_status = 'pending')
  or public.has_role((select auth.uid()), 'moderator')
  or public.has_role((select auth.uid()), 'admin')
)
with check (
  (user_id = (select auth.uid()) and moderation_status = 'pending')
  or public.has_role((select auth.uid()), 'moderator')
  or public.has_role((select auth.uid()), 'admin')
);
create policy "Authors delete their pending posts"
on public.community_posts for delete to authenticated
using (user_id = (select auth.uid()) and moderation_status = 'pending');

create policy "Owners and moderators read sensitive post locations"
on public.community_post_locations for select to authenticated
using (
  user_id = (select auth.uid())
  or public.has_role((select auth.uid()), 'moderator')
  or public.has_role((select auth.uid()), 'admin')
);
create policy "Owners add locations to their pending posts"
on public.community_post_locations for insert to authenticated
with check (
  user_id = (select auth.uid())
  and exists (
    select 1 from public.community_posts p
    where p.id = post_id
      and p.user_id = (select auth.uid())
      and p.moderation_status = 'pending'
  )
);
create policy "Owners and moderators update post locations"
on public.community_post_locations for update to authenticated
using (
  user_id = (select auth.uid())
  or public.has_role((select auth.uid()), 'moderator')
  or public.has_role((select auth.uid()), 'admin')
)
with check (
  user_id = (select auth.uid())
  or public.has_role((select auth.uid()), 'moderator')
  or public.has_role((select auth.uid()), 'admin')
);
create policy "Owners and moderators delete post locations"
on public.community_post_locations for delete to authenticated
using (
  user_id = (select auth.uid())
  or public.has_role((select auth.uid()), 'moderator')
  or public.has_role((select auth.uid()), 'admin')
);

create policy "Authors and moderators read community photos"
on public.community_photos for select to authenticated
using (
  (
    moderation_status = 'approved'
    and exists (
      select 1 from public.community_posts p
      where p.id = post_id and p.moderation_status = 'published'
    )
  )
  or exists (
    select 1 from public.community_posts p
    where p.id = post_id and p.user_id = (select auth.uid())
  )
  or public.has_role((select auth.uid()), 'moderator')
  or public.has_role((select auth.uid()), 'admin')
);
create policy "Authors attach photos to their pending posts"
on public.community_photos for insert to authenticated
with check (
  moderation_status = 'pending'
  and exists (
    select 1 from public.community_posts p
    where p.id = post_id and p.user_id = (select auth.uid())
  )
);
create policy "Moderators manage community photos"
on public.community_photos for update to authenticated
using (public.has_role((select auth.uid()), 'moderator') or public.has_role((select auth.uid()), 'admin'))
with check (public.has_role((select auth.uid()), 'moderator') or public.has_role((select auth.uid()), 'admin'));
create policy "Public can read comments on published posts"
on public.community_comments for select to anon, authenticated
using (
  (moderation_status = 'published' and exists (
    select 1 from public.community_posts p
    where p.id = post_id and p.moderation_status = 'published'
  ))
);
create policy "Authors and moderators read pending comments"
on public.community_comments for select to authenticated
using (
  user_id = (select auth.uid())
  or public.has_role((select auth.uid()), 'moderator')
  or public.has_role((select auth.uid()), 'admin')
);
create policy "Users submit pending comments"
on public.community_comments for insert to authenticated
with check (user_id = (select auth.uid()) and moderation_status = 'pending');
create policy "Authors update pending comments and moderators manage comments"
on public.community_comments for update to authenticated
using (
  (user_id = (select auth.uid()) and moderation_status = 'pending')
  or public.has_role((select auth.uid()), 'moderator')
  or public.has_role((select auth.uid()), 'admin')
)
with check (
  (user_id = (select auth.uid()) and moderation_status = 'pending')
  or public.has_role((select auth.uid()), 'moderator')
  or public.has_role((select auth.uid()), 'admin')
);
create policy "Anyone reads likes on published posts"
on public.community_post_likes for select to anon, authenticated
using (exists (
  select 1 from public.community_posts p
  where p.id = post_id and p.moderation_status = 'published'
));
create policy "Users like published community posts"
on public.community_post_likes for insert to authenticated
with check (
  user_id = (select auth.uid())
  and exists (
    select 1 from public.community_posts p
    where p.id = post_id and p.moderation_status = 'published'
  )
);
create policy "Users remove their own likes"
on public.community_post_likes for delete to authenticated
using (user_id = (select auth.uid()))
;
create policy "Users create reports for themselves"
on public.community_reports for insert to authenticated
with check (reporter_id = (select auth.uid()) and status = 'open');
create policy "Users read their own reports; moderators review reports"
on public.community_reports for select to authenticated
using (
  reporter_id = (select auth.uid())
  or public.has_role((select auth.uid()), 'moderator')
  or public.has_role((select auth.uid()), 'admin')
);
create policy "Moderators resolve reports"
on public.community_reports for update to authenticated
using (public.has_role((select auth.uid()), 'moderator') or public.has_role((select auth.uid()), 'admin'))
with check (public.has_role((select auth.uid()), 'moderator') or public.has_role((select auth.uid()), 'admin'));

create policy "Users manage their AI conversations"
on public.ai_conversations for all to authenticated
using (user_id = (select auth.uid()))
with check (user_id = (select auth.uid()));
create policy "Users read messages in their conversations"
on public.ai_messages for select to authenticated
using (exists (
  select 1 from public.ai_conversations c
  where c.id = conversation_id and c.user_id = (select auth.uid())
));
create policy "Users create only their own prompt messages"
on public.ai_messages for insert to authenticated
with check (
  role = 'user'
  and exists (
    select 1 from public.ai_conversations c
    where c.id = conversation_id and c.user_id = (select auth.uid())
  )
);

create policy "Admins manage knowledge documents"
on public.knowledge_documents for all to authenticated
using (public.has_role((select auth.uid()), 'admin'))
with check (public.has_role((select auth.uid()), 'admin'));

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  ('community-photos', 'community-photos', false, 10485760, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do nothing;

create policy "Users upload community photos to their own folder"
on storage.objects for insert to authenticated
with check (
  bucket_id = 'community-photos'
  and (storage.foldername(name))[1] = (select auth.uid())::text
);
create policy "Owners and moderators read pending community photos"
on storage.objects for select to authenticated
using (
  bucket_id = 'community-photos'
  and (
    (storage.foldername(name))[1] = (select auth.uid())::text
    or public.has_role((select auth.uid()), 'moderator')
    or public.has_role((select auth.uid()), 'admin')
  )
);
create view public.published_site_catalog
with (security_invoker = true)
as
select
  s.id,
  s.slug,
  s.name,
  s.site_type,
  s.summary,
  s.historical_period,
  s.dynasty,
  s.latitude,
  s.longitude,
  s.unesco_status
from public.heritage_sites s
where s.content_status = 'published';

grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on all tables in schema public to anon, authenticated;
grant select on public.published_site_catalog to anon, authenticated;
revoke all on function public.has_role(uuid, text) from public;
grant execute on function public.has_role(uuid, text) to authenticated;

insert into public.heritage_sites (slug, name, site_type)
values
  ('qutub-minar', 'Qutub Minar', 'Minaret and complex'),
  ('humayuns-tomb', 'Humayun''s Tomb', 'Tomb'),
  ('red-fort', 'Red Fort', 'Fort'),
  ('jantar-mantar', 'Jantar Mantar', 'Observatory'),
  ('purana-qila', 'Purana Qila', 'Fort'),
  ('safdarjungs-tomb', 'Safdarjung''s Tomb', 'Tomb'),
  ('agrasen-ki-baoli', 'Agrasen ki Baoli', 'Stepwell'),
  ('tughlaqabad-fort', 'Tughlaqabad Fort', 'Fort'),
  ('feroz-shah-kotla', 'Feroz Shah Kotla', 'Historic complex'),
  ('lodhi-garden', 'Lodhi Garden', 'Garden'),
  ('isa-khans-tomb', 'Isa Khan''s Tomb', 'Tomb'),
  ('hauz-khas-complex', 'Hauz Khas Complex', 'Historic complex'),
  ('jamali-kamali-mosque-and-tomb', 'Jamali Kamali Mosque and Tomb', 'Mosque and tomb'),
  ('adham-khans-tomb', 'Adham Khan''s Tomb', 'Tomb'),
  ('rajon-ki-baoli', 'Rajon ki Baoli', 'Stepwell'),
  ('chor-minar', 'Chor Minar', 'Tower'),
  ('bijay-mandal', 'Bijay Mandal', 'Historic site'),
  ('begumpur-mosque', 'Begumpur Mosque', 'Mosque'),
  ('moth-ki-masjid', 'Moth ki Masjid', 'Mosque'),
  ('khirki-mosque', 'Khirki Mosque', 'Mosque'),
  ('nizamuddin-dargah', 'Nizamuddin Dargah', 'Dargah'),
  ('rashtrapati-bhavan', 'Rashtrapati Bhavan', 'Government residence')
on conflict (slug) do nothing;
