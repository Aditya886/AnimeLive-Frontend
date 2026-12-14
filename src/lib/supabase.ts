<<<<<<< HEAD
import { createClient } from '@supabase/supabase-js';

// Supabase client. Configured through VITE_SUPABASE_URL and
// VITE_SUPABASE_ANON_KEY in .env.local (dev) or deployment env (prod).
// Never expose service-role keys here.

const rawUrl = String(import.meta.env.VITE_SUPABASE_URL || '')
  .trim()
  .replace(/\/+$/, '');
const rawKey = String(import.meta.env.VITE_SUPABASE_ANON_KEY || '').trim();

const hasValidUrl = /^https?:\/\/[^/\s]+/i.test(rawUrl);
export const isSupabaseConfigured = Boolean(hasValidUrl && rawKey);

if (!isSupabaseConfigured && typeof console !== 'undefined') {
  console.warn(
    '[supabase] Authentication is not configured (VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY is missing/invalid). Restart the dev server if you just updated .env.local.',
  );
}

export const supabase = isSupabaseConfigured
  ? createClient(rawUrl, rawKey, {
=======
import { createClient } from '@supabase/supabase-js'

// Supabase client. The project is configured through VITE_SUPABASE_URL /
// VITE_SUPABASE_ANON_KEY in .env.local. When either var is missing the app
// runs on a placeholder client with persistence disabled, so every consumer
// can call `supabase.*` unconditionally and gate on `isSupabaseConfigured`
// only where the UI must reflect auth availability.

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || ''
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY || ''

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseKey)

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseKey, {
>>>>>>> origin/main
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    })
  : createClient('https://placeholder.supabase.co', 'placeholder', {
      auth: { persistSession: false, autoRefreshToken: false },
<<<<<<< HEAD
    });
=======
    })
>>>>>>> origin/main
