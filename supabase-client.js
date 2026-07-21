/* ─── SUPABASE CLIENT ───
   Loaded on every page via CDN script tag (see instructions).
   Replace the two values below with your actual Project URL and anon key
   from Supabase → Settings → API.
*/
const SUPABASE_URL = 'https://oemdskpoamuwhqcbkndy.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_-MnyhIkKCzui_4wOLChpAQ_-dp6pyzj';

window.supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);