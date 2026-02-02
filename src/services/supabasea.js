import { createClient } from "@supabase/supabase-js";

export const supabaseUrl = "https://ouxtfvkdlpflumiqdqma.supabase.co";
const supabaseKey = "sb_publishable_txoWSHVVBCY4xjL8ceBINw_n-dl0xQ3";
const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;
