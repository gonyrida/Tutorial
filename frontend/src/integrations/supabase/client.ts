import { createClient } from '@supabase/supabase-js'
import type { Database } from './types'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY

// Check if environment variables are properly set
const isSupabaseConfigured = supabaseUrl && 
  supabaseKey && 
  supabaseUrl !== 'your_supabase_url_here' && 
  supabaseKey !== 'your_supabase_anon_key_here'

if (!isSupabaseConfigured) {
  console.warn('⚠️ Supabase is not configured. Please set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in your .env file');
  console.warn('📝 Get your credentials from: https://supabase.com/dashboard');
}

// Create a mock Supabase client for development when not configured
const createMockSupabaseClient = () => {
  return {
    auth: {
      getUser: () => Promise.resolve({ data: { user: null }, error: null }),
      getSession: () => Promise.resolve({ data: { session: null }, error: null }),
      signInWithPassword: (credentials: any) => Promise.resolve({ data: { user: null, session: null }, error: null }),
      signUp: (credentials: any) => Promise.resolve({ data: { user: null, session: null }, error: null }),
      signOut: () => Promise.resolve({ error: null }),
      resetPasswordForEmail: (email: string) => Promise.resolve({ error: null }),
      onAuthStateChange: (callback: any) => {
        // Call the callback immediately with no session
        callback('SIGNED_OUT', null);
        return { data: { subscription: { unsubscribe: () => {} } } };
      },
    },
    from: () => {
      const createQueryBuilder = () => {
        const queryBuilder = {
          eq: (column: string, value: any) => queryBuilder,
          order: (column: string, options?: any) => queryBuilder,
          limit: (count: number) => queryBuilder,
          range: (from: number, to: number) => queryBuilder,
          single: () => Promise.resolve({ data: null, error: null }),
          maybeSingle: () => Promise.resolve({ data: null, error: null }),
          then: (resolve: any) => resolve({ data: [], error: null }),
        };
        return queryBuilder;
      };
      
      return {
        select: createQueryBuilder,
        insert: () => Promise.resolve({ data: [], error: null }),
        update: () => Promise.resolve({ data: [], error: null }),
        delete: () => Promise.resolve({ data: [], error: null }),
      };
    },
  } as any;
};

export const supabase = isSupabaseConfigured 
  ? createClient<Database>(supabaseUrl as string, supabaseKey as string, {
      auth: {
        storage: localStorage,
        persistSession: true,
        autoRefreshToken: true,
      }
    })
  : createMockSupabaseClient();
