import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.REACT_APP_SUPABASE_URL;
const supabaseKey = process.env.REACT_APP_SUPABASE_KEY;

export const supabase = createClient(supabaseUrl, supabaseKey);

export async function getJobs() {
  const { data, error } = await supabase
    .from('jobs')
    .select('*')
    .order('deadline', { ascending: true });

  if (error) {
    console.error('Error fetching jobs:', error.message);
    return [];
  }

  return data;
}