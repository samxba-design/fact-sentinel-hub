import { createClient } from '@supabase/supabase-js';
import type { Database } from './types';
import { brokeredPreviewStorage } from './previewAuthStorage';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_PUBLISHABLE_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

const missingConfig = !SUPABASE_URL || !SUPABASE_PUBLISHABLE_KEY;
if (missingConfig) {
  console.error(
    '[SentiWatch] Missing Supabase environment variables.\n' +
    'Set VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY in your environment.\n' +
    'In Lovable: Project Settings → Environment Variables.'
  );
}

let supabaseInstance: ReturnType<typeof createClient<Database>>;

if (missingConfig) {
  // Keep the UI usable enough to show a configuration error when env vars are absent.
  supabaseInstance = {
    auth: {
      getSession: () => Promise.resolve({ data: { session: null }, error: null }),
      onAuthStateChange: () => ({ data: { subscription: { unsubscribe: () => { /* noop */ } } } }),
      signInWithPassword: () => Promise.resolve({ data: null, error: { message: 'Supabase not configured. Set VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY.' } }),
      signUp: () => Promise.resolve({ data: null, error: { message: 'Supabase not configured.' } }),
      signOut: () => Promise.resolve({ error: null }),
      resetPasswordForEmail: () => Promise.resolve({ data: {}, error: null }),
    },
    from: () => ({ select: () => ({ eq: () => ({ single: () => Promise.resolve({ data: null, error: null }), maybeSingle: () => Promise.resolve({ data: null, error: null }) }) }), insert: () => ({ select: () => ({ single: () => Promise.resolve({ data: null, error: null }) }) }) }),
    rpc: () => Promise.resolve({ data: null, error: { message: 'Supabase not configured.' } }),
    functions: { invoke: () => Promise.resolve({ data: null, error: { message: 'Supabase not configured.' } }) },
    channel: () => ({ on: () => ({ subscribe: () => { /* noop */ } }) }),
    removeChannel: () => { /* noop */ },
  } as unknown as ReturnType<typeof createClient<Database>>;
} else {
  supabaseInstance = createClient<Database>(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
    auth: {
      storage: brokeredPreviewStorage(),
      persistSession: true,
      autoRefreshToken: true,
    },
  });
}

export const supabase = supabaseInstance;
export const isSupabaseConfigured = !missingConfig;
