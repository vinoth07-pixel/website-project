# Vercel Deployment Setup — INSYRAA

The Vercel deployment now uses the same React/Vite build and the same public API logic as localhost:

- `vercel.json` builds `dist` with `npm run build`, routes `/api/*`, `/sitemap.xml`, and `/robots.txt` to `api/index.mjs`, and falls back to `/index.html` for all client-side routes.
- `api/index.mjs` implements every public endpoint from `server/index.mjs` using the shared module `server/public-logic.mjs` (validation, search/filters, hydration, sitemap/robots). No admin routes or login exist.
- `api/data/snapshot.json` is an exact export of the current localhost SQLite public dataset. Until Supabase is configured, Vercel serves this read-only snapshot so the UI, listings, search/filters, property/project/location details, sitemap, and robots match localhost exactly. Form submissions return a clear `503` configuration notice.
- When `SUPABASE_URL` + `SUPABASE_SERVICE_ROLE_KEY` are set, the same function switches to Supabase Postgres (`api/supabase-store.mjs`) and persists enquiries, leads, and site visits.

## One-time Supabase setup (required for production form persistence)

1. Create a Supabase project at <https://supabase.com/dashboard> (no credit card needed for the free tier).
2. In **SQL Editor → New query**, run the full contents of `supabase/migrations/001_initial_schema.sql`.
3. Copy **Project URL** and **service_role** key from **Project Settings → API**.
   - The `service_role` key is server-side only. Never prefix it with `VITE_` or expose it in frontend code.

## Migrate existing localhost data (no data loss)

From this project directory (while `server/data/insyraa.db` still holds your current data):

```powershell
$env:SUPABASE_URL="https://YOUR-PROJECT.supabase.co"
$env:SUPABASE_SERVICE_ROLE_KEY="YOUR-SERVICE-ROLE-KEY"
npm run migrate:supabase
```

This copies all `business_settings`, `locations`, `projects`, `properties`, `property_images`, `property_documents`, `project_units`, `enquiries`, `site_visits`, `leads`, `testimonials`, and `audit_logs` rows, **preserving IDs** so every relationship stays intact. It is idempotent (safe to re-run). Legacy admin `profiles` rows are intentionally skipped because the admin panel was removed and Supabase `profiles` requires `auth.users`.

## Configure Vercel environment variables

In Vercel Dashboard → `website-project-j46c` → **Settings → Environment Variables**, add (Production, Preview, Development):

| Variable | Value |
|---|---|
| `SUPABASE_URL` | `https://YOUR-PROJECT.supabase.co` |
| `SUPABASE_SERVICE_ROLE_KEY` | Your Supabase `service_role` key |
| `VITE_SITE_URL` | `https://website-project-j46c.vercel.app` (or your custom production domain) |

Set `VITE_SITE_URL` to the exact production origin so canonical URLs and the sitemap/robots `Sitemap:` line match your live domain. If omitted, the function derives the origin from `VERCEL_PROJECT_PRODUCTION_URL` / the request host and the frontend uses `window.location.origin`.

Then trigger a redeploy of `main` (or push a commit) and verify:

- `https://website-project-j46c.vercel.app/api/health` → `200`
- `https://website-project-j46c.vercel.app/api/bootstrap` → `200` with 4 projects, 5 properties, 4 locations
- `https://website-project-j46c.vercel.app/properties`, `/projects`, `/contact`, `/book-site-visit` → `200`
- `https://website-project-j46c.vercel.app/sitemap.xml` → absolute `https://...` URLs
- Submit a test enquiry and site visit; rows appear in Supabase `enquiries` / `site_visits`.

## Local checks

```powershell
npm run build
npm run verify
# with npm run dev:api running on port 3001:
npm run verify:vercel
```
