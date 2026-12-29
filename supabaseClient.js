const { createClient } = require("@supabase/supabase-js");

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;

if (!supabaseUrl || !supabaseKey) {
  throw new Error(
    "Missing SUPABASE_URL or SUPABASE_KEY in environment variables."
  );
}

if (
  supabaseUrl.includes("YOUR_") ||
  supabaseKey.includes("YOUR_")
) {
  throw new Error(
    "Replace Supabase placeholders in your .env file."
  );
}

const supabase = createClient(supabaseUrl, supabaseKey);

module.exports = supabase;