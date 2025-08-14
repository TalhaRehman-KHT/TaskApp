import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Listen for changes in authentication
supabase.auth.onAuthStateChange((event, session) => {
    if (session) {
        localStorage.setItem("userSession", JSON.stringify(session));
    } else {
        localStorage.removeItem("userSession");
    }
});