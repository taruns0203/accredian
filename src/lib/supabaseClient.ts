import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseAnonKey =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  "";
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || "";

// Check if credentials are properly configured (not placeholder defaults)
export const isSupabaseConfigured = Boolean(
  supabaseUrl &&
  supabaseUrl !== "https://your-project-id.supabase.co" &&
  (supabaseAnonKey || supabaseServiceKey)
);

// Client for server-side API routes using Service Role or Anon/Publishable key
export const getSupabaseServerClient = () => {
  if (!isSupabaseConfigured) {
    return null;
  }
  const key = supabaseServiceKey || supabaseAnonKey;
  return createClient(supabaseUrl, key, {
    auth: { persistSession: false },
  });
};
