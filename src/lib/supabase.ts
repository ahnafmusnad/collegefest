/**
 * Supabase client for the CDCC site.
 *
 * The PUBLIC anon key is safe to ship to the browser — Row Level Security
 * (see supabase/schema.sql) is what protects the data:
 *   • anyone (even logged-out visitors) may READ site_content and site-images
 *   • only signed-in committee accounts may WRITE
 *
 * NEVER put the Supabase "service_role" key anywhere in this repo or in
 * Vercel's public env vars — it bypasses all security rules.
 */
import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const isSupabaseConfigured: boolean = Boolean(
  url &&
    anonKey &&
    /^https:\/\/[a-z0-9-]+\.supabase\.(co|in|io|net)/i.test(url.trim()) &&
    anonKey.trim().length > 20
);

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(url!.trim(), anonKey!.trim(), {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    })
  : null;

/** Table holding the single published content document. */
export const SITE_CONTENT_TABLE = 'site_content';
/** Storage bucket for images uploaded from the admin panel. */
export const SITE_IMAGES_BUCKET = 'site-images';
/** Primary key of the one and only published row. */
export const PUBLISHED_ROW_ID = 'published';
