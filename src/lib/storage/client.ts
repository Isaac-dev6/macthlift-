import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/**
 * Server-only access to Supabase with the project's secret key (it bypasses row level security,
 * which blocks everyone else). Never import this from a client component.
 *
 * Needs SUPABASE_URL and SUPABASE_SECRET_KEY (see .env.example). Without them the app keeps
 * running in demo mode: nothing is uploaded or stored.
 */

export const PHOTOS_BUCKET = "photos";

export function isStorageConfigured(): boolean {
  return Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SECRET_KEY);
}

let client: SupabaseClient | null = null;

export function db(): SupabaseClient {
  if (!isStorageConfigured())
    throw new Error(
      "Storage is not configured (SUPABASE_URL / SUPABASE_SECRET_KEY).",
    );
  client ??= createClient(
    process.env.SUPABASE_URL!,
    process.env.SUPABASE_SECRET_KEY!,
    {
      auth: { persistSession: false, autoRefreshToken: false },
    },
  );
  return client;
}
