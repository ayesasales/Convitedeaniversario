import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://gbffvttlzxxadylfoysp.supabase.co'
const supabaseKey = 'sb_publishable_TDeMuJ90oteyU9sWzudpjw_Lh1xsCJv'

export const supabase = createClient(supabaseUrl, supabaseKey)