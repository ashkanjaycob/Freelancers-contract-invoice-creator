require('dotenv').config();
const { createClient } = require('@supabase/supabase-js');
const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);

async function check() {
  const { data, error } = await supabase.from('contracts').select('*').limit(1);
  console.log("Contracts columns:", data ? Object.keys(data[0] || {}) : "No data");
}
check();
