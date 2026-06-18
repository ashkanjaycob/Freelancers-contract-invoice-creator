require('dotenv').config();
const { createClient } = require('@supabase/supabase-js');
const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);

async function check() {
  const { data, error } = await supabase.from('users').select('*').eq('telegram_id', '662513039').single();
  console.log("Template HTML:");
  console.log(data.custom_template);
}
check();
