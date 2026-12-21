-- MatchLift, step 2: the real storage schema.
--
-- Four tables. None of them can be read or written with the public (anon) key: row level
-- security is on and there is no policy, and the table rights of the anon and authenticated
-- roles are revoked. Only the app's server routes, with the secret key, reach the data.
--
-- Retention (validated in phase 0): images 7 days, text results 90 days. Each row carries its
-- own deletion date (delete_after); the purge-expired function, run every hour by pg_cron,
-- deletes everything past that date (see 20261221090100_purge_schedule.sql).

-- One analysis = one profile sent by one person, reached only through its secret link.
create table public.analyses (
  id uuid primary key default gen_random_uuid(),
  -- SHA-256 of the secret in the link. The secret itself is never stored, so a copy of the
  -- database is not enough to open anyone's result.
  secret_hash text not null unique check (secret_hash ~ '^[0-9a-f]{64}$'),
  locale text not null check (locale in ('fr', 'en')),
  status text not null default 'uploaded' check (status in ('uploaded', 'analyzed')),
  -- Questionnaire answers, e.g. {"app": "app.hinge", "age": "age.a25", ...}. Checked by the
  -- server against the allowed answers before insert.
  answers jsonb not null default '{}'::jsonb check (jsonb_typeof(answers) = 'object'),
  -- When the person ticked « 18 ans ou plus et ce sont mes propres photos ». Required.
  consent_at timestamptz not null,
  -- Free result (score + the 2 main errors), sent to the browser.
  free_result jsonb,
  -- Full diagnosis. Never sent to the browser before payment.
  full_result jsonb,
  -- Set when the photos are deleted (by the person or by the 7-day purge).
  photos_deleted_at timestamptz,
  created_at timestamptz not null default now(),
  delete_after timestamptz not null default now() + interval '90 days'
);

create index analyses_delete_after_idx on public.analyses (delete_after);

-- One row per uploaded photo. The file itself is in the private "photos" bucket.
create table public.images (
  id uuid primary key default gen_random_uuid(),
  analysis_id uuid not null references public.analyses (id) on delete cascade,
  position smallint not null check (position between 1 and 9),
  -- Path in the "photos" bucket: <analysis id>/<image id>.jpg
  storage_path text not null unique,
  width integer not null check (width between 1 and 1600),
  height integer not null check (height between 1 and 1600),
  bytes integer not null check (bytes > 0),
  created_at timestamptz not null default now(),
  delete_after timestamptz not null default now() + interval '7 days',
  unique (analysis_id, position)
);

create index images_analysis_id_idx on public.images (analysis_id);
create index images_delete_after_idx on public.images (delete_after);

-- Payments (step 4). Created now so the schema is complete; nothing writes to it yet.
-- Deleted with their analysis after 90 days: the payment provider keeps the legal records.
create table public.payments (
  id uuid primary key default gen_random_uuid(),
  analysis_id uuid not null references public.analyses (id) on delete cascade,
  provider text not null,
  provider_ref text unique,
  status text not null default 'pending' check (status in ('pending', 'paid', 'failed', 'refunded')),
  -- Where the result link is sent after payment.
  email text,
  amount_cents integer check (amount_cents >= 0),
  currency text check (currency ~ '^[A-Z]{3}$'),
  created_at timestamptz not null default now(),
  paid_at timestamptz
);

create index payments_analysis_id_idx on public.payments (analysis_id);

-- Visit measurement: only totals per day (UTC), language and step. Nothing about a person:
-- no identifier, no IP address, no cookie.
create table public.events (
  day date not null default current_date,
  locale text not null check (locale in ('fr', 'en')),
  step text not null check (
    step in ('visit', 'analysis_started', 'upload_completed', 'free_result_viewed', 'unlock_clicked')
  ),
  count bigint not null default 0 check (count >= 0),
  primary key (day, locale, step)
);

-- +1 on today's total for a step. Called by the app's server only.
create function public.increment_event(p_step text, p_locale text)
returns void
language sql
security invoker
set search_path = ''
as $$
  insert into public.events (day, locale, step, count)
  values (current_date, p_locale, p_step, 1)
  on conflict (day, locale, step) do update set count = public.events.count + 1;
$$;

-- No public access at all: RLS on, no policy, rights revoked.
alter table public.analyses enable row level security;
alter table public.images enable row level security;
alter table public.payments enable row level security;
alter table public.events enable row level security;

revoke all on table public.analyses, public.images, public.payments, public.events from anon, authenticated;
revoke all on function public.increment_event(text, text) from public, anon, authenticated;
grant execute on function public.increment_event(text, text) to service_role;

-- Private bucket for the photos: no public URL, no storage policy, so only the server (secret
-- key) can write, read or delete. Photos are shown through signed URLs valid a few minutes.
-- Files arrive already resized (1600 px max) and re-encoded as JPEG without EXIF/GPS data.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('photos', 'photos', false, 5242880, array['image/jpeg'])
on conflict (id) do update
  set public = false,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;
