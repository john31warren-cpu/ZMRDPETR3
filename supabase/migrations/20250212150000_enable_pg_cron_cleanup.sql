-- pg_cron + pg_net: schedule cleanup-editor-designs Edge Function daily at 03:00 UTC
--
-- PREREQUISITE: Before this works, store secrets in Supabase Vault (run in SQL Editor):
--   SELECT vault.create_secret('https://YOUR_PROJECT_REF.supabase.co', 'project_url');
--   SELECT vault.create_secret('YOUR_SERVICE_ROLE_KEY', 'service_role_key');
--
-- Replace YOUR_PROJECT_REF with your Supabase project ref (Dashboard → Settings → General).
-- Replace YOUR_SERVICE_ROLE_KEY with the service_role key (Dashboard → Settings → API).
--
-- =============================================================================
-- Extensions
-- =============================================================================
CREATE EXTENSION IF NOT EXISTS pg_cron;
CREATE EXTENSION IF NOT EXISTS pg_net;

-- =============================================================================
-- Cron job: cleanup-editor-designs daily at 03:00 UTC
-- =============================================================================
SELECT cron.schedule(
  'cleanup-editor-designs-daily',
  '0 3 * * *',
  $$
  SELECT net.http_post(
    url := (SELECT decrypted_secret FROM vault.decrypted_secrets WHERE name = 'project_url') || '/functions/v1/cleanup-editor-designs',
    headers := jsonb_build_object(
      'Content-Type', 'application/json',
      'Authorization', 'Bearer ' || (SELECT decrypted_secret FROM vault.decrypted_secrets WHERE name = 'service_role_key')
    ),
    body := '{}'::jsonb
  ) AS request_id;
  $$
);
