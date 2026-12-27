import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

// True only once both env vars are set (i.e. after you connect Supabase in
// Vercel → Settings → Environment Variables). Until then the site renders
// with the built-in fallback data instead of crashing.
export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseKey)

// Singleton client — safe to import anywhere in the app.
// When env vars are missing we still hand back a valid (placeholder) client so
// importing this module never throws during build; data helpers short-circuit
// on `isSupabaseConfigured` before ever using it.
export const supabase = createClient(
  supabaseUrl ?? 'https://placeholder.supabase.co',
  supabaseKey ?? 'placeholder-anon-key',
  {
    global: {
      // Next.js caches server-side fetches separately from the page itself. Keep
      // that cache as short as the pages' own `revalidate = 60`, otherwise a
      // rebuilt page can still show old rankings. (Not `no-store`: that would
      // make every page fully dynamic.) Browsers ignore the `next` option.
      fetch: (input, init) => fetch(input, { ...init, next: { revalidate: 60 } }),
    },
  },
)
