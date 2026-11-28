// Mukundgarh Mart - Central Supabase Config
const SUPABASE_URL = "https://rtpokgsusywtczklzato.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_wnfKrb9xt197_M09amgyfQ_Oe2e1fEx"

// Supabase v2 Client इनिशियलाइज़ेशन
let client = null;

if (window.supabase && typeof window.supabase.createClient === 'function') {
    client = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
} else if (typeof createClient === 'function') {
    client = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
}

// सभी जगह के लिए उपलब्ध कराना
window.supabase = client;
window.db = client;
const dbClient = client;