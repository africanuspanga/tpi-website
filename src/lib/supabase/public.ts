import "server-only";
import {
  createClient as createSupabaseClient,
  type SupabaseClient,
} from "@supabase/supabase-js";

/**
 * Cookieless anon client for PUBLIC, read-only data.
 *
 * Unlike `@/lib/supabase/server`, this never calls `cookies()`, so pages that
 * use it can be statically rendered and cached (ISR) instead of re-rendering
 * on every single request. Public visitors are anonymous anyway, and every
 * public query filters on published/active rows, so RLS results are identical.
 */
let client: SupabaseClient | null = null;

export function createPublicClient(): SupabaseClient {
  if (!client) {
    client = createSupabaseClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      { auth: { autoRefreshToken: false, persistSession: false } }
    );
  }
  return client;
}
