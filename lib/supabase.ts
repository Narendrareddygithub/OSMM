import { createClient } from '@supabase/supabase-js';

// NOTE: In a real environment, these would be process.env.NEXT_PUBLIC_SUPABASE_URL
// For this MVP demo generator, we will handle the case where they are missing gracefully
// to allow the UI to render with mock data.

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co';
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder';

export const supabase = createClient(supabaseUrl, supabaseKey);

// Helper to simulate auth if no backend is actually connected in this preview
export const isMockEnvironment = supabaseUrl === 'https://placeholder.supabase.co';
