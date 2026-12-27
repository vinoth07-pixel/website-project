# INSYRAA — Real Estate & Property Developers Platform

A multi-page real estate showroom, property discovery portal, lead & site-visit capture system built with React, Vite, Tailwind CSS, Framer Motion, Zod, and a Node.js + `node:sqlite` REST API (with a matching Supabase PostgreSQL migration schema).

## Technology Stack

- **Frontend:** React 19, React Router DOM 7, Vite 6, Tailwind CSS v4, Framer Motion, Lucide React
- **Backend API:** Node.js HTTP server (`server/index.mjs`) with built-in `node:sqlite` (`server/db.mjs`), request rate limiting (`server/auth.mjs`), and Zod validation; identical Vercel Function in `api/index.mjs`
- **Cloud Database Parity:** Supabase PostgreSQL (`api/supabase-store.mjs`) + Row Level Security migration in `supabase/migrations/001_initial_schema.sql`, plus an exported read-only data snapshot (`api/data/snapshot.json`) for zero-config preview parity

## Local Development

1. Copy `.env.example` to `.env` and set `VITE_SITE_URL` for your deployment origin.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the backend API server (port `3001`):
   ```bash
   npm run dev:api
   ```
4. In a second terminal, start the Vite frontend dev server (port `5173`, proxies `/api` to `127.0.0.1:3001`):
   ```bash
   npm run dev
   ```
5. Build for production:
   ```bash
   npm run build
   npm start
   ```
6. Run automated public API, form, and SEO checks (uses an isolated temporary database):
   ```bash
   npm run verify
   ```
7. Verify Vercel serverless handler parity against the running localhost API:
   ```bash
   npm run verify:vercel
   ```

## Vercel Deployment

See `VERCEL_SETUP.md` for the Supabase Postgres setup and data migration steps. `vercel.json` routes `/api/*`, `/sitemap.xml`, and `/robots.txt` to the single `api/index.mjs` function and applies an SPA fallback to `/index.html` for all public routes.

## Content & Data Management

- Public listings, enquiries, and site visits persist in `server/data/insyraa.db`.
- Business contact channels and feature switches are defined in `src/config/business.js` and the `business_profile` row of `business_settings`.

## Integrations

- **WhatsApp:** Configure the verified WhatsApp number (country code + digits) in the `business_profile` settings or `src/config/business.js`. All context-aware WhatsApp links activate once configured.
- **Email / WhatsApp Business Webhook / Maps / Analytics:** See `.env.example` for optional provider keys (`RESEND_API_KEY`, `WHATSAPP_PROVIDER_TOKEN`, `NEXT_PUBLIC_MAP_PROVIDER_KEY`, `VITE_ANALYTICS_ID`).
- **Backups:** Back up `server/data/insyraa.db` regularly or migrate to Supabase PostgreSQL using `supabase/migrations/001_initial_schema.sql`.
