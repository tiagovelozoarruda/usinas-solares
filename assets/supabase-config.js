// Preencher depois de criar o projeto no Supabase (Project Settings > API)
const SUPABASE_URL = "https://werdyikxeykprytrwjvo.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_bAll4M43oASF9wA-vyFO5A_X1gm9I12";

// WhatsApp do dono das usinas, pra onde o cliente é direcionado quando quer pagar o aviso
const ADMIN_WHATSAPP = "5581981540757";

const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
