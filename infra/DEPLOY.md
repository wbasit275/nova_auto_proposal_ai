# Deployment Notes (quick)

## Supabase
1. Create a new project on supabase.com
2. In SQL Editor, run `backend/supabase-schema.sql` to create the `usage` table:
   - columns: id (uuid), user_id (text), count (int), last_reset (timestamp)

3. Copy the `anon` and `service` keys into .env (frontend uses anon key; backend uses service key)

## Backend (Render)
- Create new Web Service, connect repo, set build command: `npm install`
- Start command: `npm start`
- Set environment variables from `backend/.env.example`

## Frontend (Vercel)
- Create a new Vercel project from the `frontend/` folder
- Set environment variables (VITE_SUPABASE_URL, VITE_SUPABASE_KEY, VITE_BACKEND_URL)
