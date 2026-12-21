-- MatchLift, step 2: automatic deletion.
--
-- Every hour (minute 17), pg_cron calls the purge-expired Edge Function through pg_net.
-- The function deletes the photo files past their 7 days through the Storage API (Supabase
-- forbids deleting storage files from SQL), then the expired rows: images after 7 days,
-- analyses (and their payments) after 90 days.
--
-- The call needs two secrets, stored in the Vault (never in this file):
--   matchlift_project_url   e.g. https://<project-ref>.supabase.co
--   matchlift_purge_secret  the same random value as the function's PURGE_SECRET
-- Locally they come from supabase/seed.sql. On the hosted project, see README (étape 2).

create extension if not exists pg_cron;
create extension if not exists pg_net with schema extensions;

-- Builds and sends the HTTP call. Kept as a function so the schedule stays one line and the
-- purge can also be triggered by hand: select public.request_purge();
create function public.request_purge()
returns bigint
language sql
security definer
set search_path = ''
as $$
  select net.http_post(
    url := (select decrypted_secret from vault.decrypted_secrets where name = 'matchlift_project_url')
      || '/functions/v1/purge-expired',
    headers := jsonb_build_object(
      'Content-Type', 'application/json',
      'Authorization', 'Bearer ' || (
        select decrypted_secret from vault.decrypted_secrets where name = 'matchlift_purge_secret'
      )
    ),
    body := '{}'::jsonb,
    timeout_milliseconds := 60000
  );
$$;

revoke all on function public.request_purge() from public, anon, authenticated;

select cron.schedule('matchlift-purge-expired', '17 * * * *', 'select public.request_purge()');
