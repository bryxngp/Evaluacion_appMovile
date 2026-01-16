import { createClient } from '@supabase/supabase-js'

// Create a single supabase client for interacting with your database
export const supabase = createClient(
    'https://leubmuhyxfvbvbbcmmfb.supabase.co', 
    'sb_publishable_UkkDdbR1ANXG38HOhdFanA_kGHjfCTU')