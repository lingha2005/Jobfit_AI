# JobFit AI
Scores a resume against a job description (out of 100) and tailors it. Google sign-in (Supabase), AI by Cloudflare Workers AI.

Vercel environment variables:
- SUPABASE_URL
- SUPABASE_PUBLISHABLE_KEY
- CLOUDFLARE_ACCOUNT_ID
- CLOUDFLARE_API_TOKEN
- DAILY_LIMIT (optional, checks per person per day, default 3)
- CF_MODEL (optional, default @cf/openai/gpt-oss-20b)

Run supabase.sql once in the Supabase SQL Editor.

Also run supabase-resumes.sql once (saves each person's resume).
- SUPABASE_SECRET_KEY (server only; lets the Delete my account button work)
