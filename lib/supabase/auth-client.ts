import { createClient } from "@supabase/supabase-js";

/**
 * Creates a Supabase client authenticated as the given user (via JWT).
 * Use in API routes when you need RLS to apply for the user.
 */
export function createAuthClient(accessToken: string) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anonKey) {
    throw new Error("Missing Supabase env for auth client");
  }
  return createClient(url, anonKey, {
    global: {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    },
  });
}
