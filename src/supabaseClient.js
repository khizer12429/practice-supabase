import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://tjvtwaovtluxuhypvngi.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRqdnR3YW92dGx1eHVoeXB2bmdpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzMzNjAzNTcsImV4cCI6MjA4ODkzNjM1N30.OGzk2F8MZlyxG0DSfDzOUpiFxy52ETVZG-E1V57oxqE";

export const supabase = createClient(supabaseUrl, supabaseKey);
