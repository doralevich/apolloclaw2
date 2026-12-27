-- Daily totals of ChatGPT ad visits, booking clicks and lead forms (lib/ad-visit.ts).
--
-- GA4 and the ad pixel report nothing until a visitor accepts cookies. This table is the
-- consent-independent count, so it holds aggregates only: there is no row per visit, and no
-- column for an IP address, user agent, referrer, URL, visitor id or anything typed into a form.

create table if not exists public.ad_event_counts (
  day    date    not null,  -- America/New_York
  ad_id  text    not null check (ad_id ~ '^ad_[a-f0-9]{8,64}$'),
  event  text    not null check (event in ('landing', 'booking_click', 'lead')),
  path   text    not null check (length(path) <= 128),  -- landing page, path only
  count  bigint  not null default 0,
  primary key (day, ad_id, event, path)
);

-- Server-only: RLS on with NO policy, as in 0007.
alter table public.ad_event_counts enable row level security;

-- Atomic increment. SECURITY DEFINER with search_path pinned, as in 0007.
create or replace function public.record_ad_event(
  p_ad_id text,
  p_event text,
  p_path  text
)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.ad_event_counts (day, ad_id, event, path, count)
  values ((now() at time zone 'America/New_York')::date, p_ad_id, p_event, p_path, 1)
  on conflict (day, ad_id, event, path)
    do update set count = public.ad_event_counts.count + 1;

  -- The rate limiter keys its rows by IP address. Drop this endpoint's old windows so an ad
  -- visitor's address does not sit in the database. Its window is one minute.
  delete from public.rate_limits
  where bucket like 'visit-count:%' and window_start < now() - interval '1 hour';
end;
$$;

revoke all on function public.record_ad_event(text, text, text) from public, anon, authenticated;
grant execute on function public.record_ad_event(text, text, text) to service_role;

comment on table public.ad_event_counts is
  'Anonymous daily totals for ChatGPT ad traffic. Server-only (RLS on, no policy).';
