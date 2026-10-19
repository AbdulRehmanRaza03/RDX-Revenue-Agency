import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/**
 * Server-only Supabase client (Section 10.6 / SEC-003).
 *
 * Uses the SERVICE ROLE key for privileged server-side inserts only.
 * This file MUST NOT be imported into any client component or `NEXT_PUBLIC_*`
 * value. The service-role key is never exposed to the browser.
 *
 * Reads of leads are server-mediated; there is no public read path.
 */

const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

/**
 * Returns a server-side Supabase client with service-role privileges.
 * Throws if configuration is missing so the route can degrade gracefully.
 */
export function getSupabaseAdmin(): SupabaseClient {
  if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
    throw new Error("Supabase is not configured (missing URL or service-role key).");
  }

  return createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}

/** Whether Supabase is configured at all (used for graceful degradation). */
export function isSupabaseConfigured(): boolean {
  return Boolean(SUPABASE_URL && SUPABASE_SERVICE_ROLE_KEY);
}
