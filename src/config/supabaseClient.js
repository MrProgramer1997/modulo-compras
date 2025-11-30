import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const SUPABASE_URL = "https://rlrqthokgphuoouzyusw.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJscnF0aG9rZ3BodW9vdXp5dXN3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ0NjU5MzEsImV4cCI6MjA4MDA0MTkzMX0.Tcn8VU-92CTddFt5jl93AJdaSxi4xDj3z1deiR7bQ78";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
