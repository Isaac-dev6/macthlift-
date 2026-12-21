-- LOCAL ONLY (run by `supabase start` / `supabase db reset`, never on the hosted project).
-- Vault secrets read by public.request_purge(). Inside the local Docker network the API
-- gateway answers at http://kong:8000. The purge secret matches supabase/functions/.env.
select vault.create_secret('http://kong:8000', 'matchlift_project_url');
select vault.create_secret('local-only-purge-secret', 'matchlift_purge_secret');
