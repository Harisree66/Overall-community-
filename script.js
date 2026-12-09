const SUPABASE_URL =
  "https://tvqmbsgvjwhjmuofrytt.supabase.co";

const SUPABASE_KEY =
  "sb_publishable_9QpDo5ciW8tOMjsThCLLeg_G2IiKCY2";

const supabaseClient = supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);

console.log("Supabase connection initialized!");
async function testConnection() {
  const { data, error } = await supabaseClient
    .from("issues")
    .select("id")
    .limit(1);

  if (error) {
    console.error("Database error:", error.message);
  } else {
    console.log("Database connected successfully!", data);
  }
}

testConnection();