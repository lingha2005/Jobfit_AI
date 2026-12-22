// Deletes the signed-in user's account. Saved resume and usage rows are removed with it.
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Use POST.' });
  const { SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, SUPABASE_SECRET_KEY } = process.env;
  const token = (req.headers.authorization || '').replace(/^Bearer /, '');
  if (!token) return res.status(401).json({ error: 'Please sign in first.' });
  if (!SUPABASE_SECRET_KEY) return res.status(500).json({ error: 'Account deletion is not set up yet.' });

  // Find out who is asking.
  const who = await fetch(`${SUPABASE_URL}/auth/v1/user`, { headers: { apikey: SUPABASE_PUBLISHABLE_KEY, authorization: `Bearer ${token}` } });
  if (!who.ok) return res.status(401).json({ error: 'Your sign-in expired. Please sign in again.' });
  const user = await who.json();

  // Delete that user with the secret key.
  const headers = { apikey: SUPABASE_SECRET_KEY };
  if (SUPABASE_SECRET_KEY.startsWith('eyJ')) headers.authorization = `Bearer ${SUPABASE_SECRET_KEY}`;
  const del = await fetch(`${SUPABASE_URL}/auth/v1/admin/users/${user.id}`, { method: 'DELETE', headers });
  if (!del.ok) {
    console.error(await del.text());
    return res.status(500).json({ error: 'Could not delete the account. Check the Vercel logs.' });
  }
  res.status(200).json({ ok: true });
}
