import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || '';

const isValidUrl = (url: string): boolean => {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
};

const isSupabaseConfigured = supabaseUrl && isValidUrl(supabaseUrl) && supabaseAnonKey;
const isSupabaseAdminConfigured = supabaseUrl && isValidUrl(supabaseUrl) && supabaseServiceKey;

if (!isSupabaseConfigured) {
  console.warn('Warning: NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY environment variables are missing or invalid.');
}

// Standard client for public / client-side operations (respects RLS)
export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

// Admin client for secure server-side operations (bypasses RLS)
// This should only be used in API routes or Server Actions.
export const supabaseAdmin = typeof window === 'undefined' && isSupabaseAdminConfigured
  ? createClient(supabaseUrl, supabaseServiceKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    })
  : supabase; // Fallback to standard client if on client-side or service key is missing


