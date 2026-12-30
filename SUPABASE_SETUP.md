# Supabase Database Setup (Free Cloud Postgres DB)

Once connected, every guest's Birthday Wish and Heart Cheer saves in **Supabase** and appears live across all phones (both via Cloudflare Tunnel and when deployed to Vercel / Netlify / Cloudflare Pages).

## 3-Minute Setup

1. **Create a free project** at [supabase.com](https://supabase.com) (region: **Mumbai / ap-south-1** is closest for guests in Mumbai).
2. **Create the `wishes` table:**
   - Open **SQL Editor** in your Supabase dashboard.
   - Paste the contents of [`supabase_schema.sql`](./supabase_schema.sql) and click **Run**.
3. **Add your keys to `.env`:**
   - Go to **Project Settings → API** and copy:
     - **Project URL** (`https://xxxx.supabase.co`)
     - **anon / public** key
   - Paste both into `.env`:
     ```env
     VITE_SUPABASE_URL=https://xxxx.supabase.co
     VITE_SUPABASE_ANON_KEY=eyJ...
     ```
   - Restart `npm run dev` (and if deploying to Vercel/Netlify/Cloudflare Pages, add the same two environment variables in your hosting dashboard before deploying).
