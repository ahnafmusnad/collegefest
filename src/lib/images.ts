/**
 * Image handling for the Admin Console.
 * With Supabase configured → uploads to the public `site-images` bucket and
 * returns its public URL. In preview mode → embeds a data: URL (fine for
 * local testing; the published doc stays small because it never leaves the
 * browser).
 */
import { supabase, isSupabaseConfigured, SITE_IMAGES_BUCKET } from './supabase';

const MAX_BYTES = 5 * 1024 * 1024; // 5 MB
const ALLOWED = ['image/png', 'image/jpeg', 'image/webp', 'image/gif', 'image/avif', 'image/svg+xml'];

export interface UploadResult {
  ok: boolean;
  url?: string;
  error?: string;
}

export async function uploadSiteImage(file: File): Promise<UploadResult> {
  if (!ALLOWED.includes(file.type)) {
    return { ok: false, error: 'That file type is not allowed. Use PNG, JPG, WebP, GIF, AVIF or SVG.' };
  }
  if (file.size > MAX_BYTES) {
    return { ok: false, error: 'Image is larger than 5 MB. Please compress it first.' };
  }

  if (!isSupabaseConfigured || !supabase) {
    // Preview mode — embed as data URL so the admin still demos end-to-end.
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = () => resolve({ ok: true, url: String(reader.result) });
      reader.onerror = () => resolve({ ok: false, error: 'Could not read the file.' });
      reader.readAsDataURL(file);
    });
  }

  const safeName = file.name
    .toLowerCase()
    .replace(/[^a-z0-9.]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
  const path = `uploads/${Date.now()}-${Math.random().toString(36).slice(2, 8)}-${safeName}`;

  const { error } = await supabase.storage
    .from(SITE_IMAGES_BUCKET)
    .upload(path, file, { cacheControl: '31536000', upsert: false, contentType: file.type });
  if (error) {
    return { ok: false, error: error.message };
  }
  const { data } = supabase.storage.from(SITE_IMAGES_BUCKET).getPublicUrl(path);
  return { ok: true, url: data.publicUrl };
}
