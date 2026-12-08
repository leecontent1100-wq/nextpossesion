const SUPABASE_URL = "https://oexqpltmxajgjvpaqldr.supabase.co/rest/v1/";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_4GkQyYRKkTARRWiFx6biPQ_z7sTlnoD";

const supabaseClient = supabase.createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);
