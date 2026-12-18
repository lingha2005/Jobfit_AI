// Sends the two PUBLIC Supabase values to the page. Never put secret keys here.
export default function handler(req, res) {
  res.status(200).json({ url: process.env.SUPABASE_URL, key: process.env.SUPABASE_PUBLISHABLE_KEY });
}
