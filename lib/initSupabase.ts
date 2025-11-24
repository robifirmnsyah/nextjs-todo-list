import { createClient } from '@supabase/supabase-js'

// Support both common env var names. Some projects name the publishable
// key `NEXT_PUBLIC_SUPABASE_ANON_KEY` while others use
// `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`. Prefer the anon key variable.
const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? ''
const SUPABASE_ANON_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ??
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ??
  ''

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)

// If either value is missing at runtime you'll still get a clear error from
// the Supabase client. If you prefer failing earlier with a custom message,
// uncomment the lines below to throw a friendlier error during initialization.
// if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
//   throw new Error('Missing Supabase env vars: NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY are required')
// }
