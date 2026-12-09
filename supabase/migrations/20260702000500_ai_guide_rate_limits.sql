create table public.ai_guide_rate_limits (
  client_hash text primary key
    check (client_hash ~ '^[0-9a-f]{64}$'),
  window_started_at timestamptz not null default now(),
  request_count integer not null default 0
    check (request_count >= 0)
);

create index ai_guide_rate_limits_window_idx
  on public.ai_guide_rate_limits (window_started_at);

alter table public.ai_guide_rate_limits enable row level security;
revoke all on public.ai_guide_rate_limits from public, anon, authenticated;

create or replace function public.consume_ai_guide_rate_limit(p_client_hash text)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  current_count integer;
begin
  if p_client_hash is null or p_client_hash !~ '^[0-9a-f]{64}$' then
    raise exception 'Invalid rate-limit key';
  end if;

  delete from public.ai_guide_rate_limits
  where window_started_at < now() - interval '1 day';

  insert into public.ai_guide_rate_limits (client_hash, window_started_at, request_count)
  values (p_client_hash, now(), 1)
  on conflict (client_hash) do update
  set
    window_started_at = case
      when public.ai_guide_rate_limits.window_started_at <= now() - interval '1 minute'
        then now()
      else public.ai_guide_rate_limits.window_started_at
    end,
    request_count = case
      when public.ai_guide_rate_limits.window_started_at <= now() - interval '1 minute'
        then 1
      else public.ai_guide_rate_limits.request_count + 1
    end
  returning request_count into current_count;

  return current_count <= 10;
end;
$$;

revoke all on function public.consume_ai_guide_rate_limit(text) from public, anon, authenticated;
grant execute on function public.consume_ai_guide_rate_limit(text) to service_role;
