# FEATURE_STATUS.md

## Completed Features (Active & Tested Against SQLite Backend)
- Multi-page React Router architecture (`/`, `/properties`, `/properties/:slug`, `/projects`, `/projects/:slug`, `/locations`, `/locations/:slug`, `/residential`, `/apartments`, `/villas`, `/commercial`, `/plots`, `/upcoming-projects`, `/about`, `/process`, `/gallery`, `/compare`, `/emi-calculator`, `/contact`, `/book-site-visit`, `/privacy`, `/terms`, `/disclaimer`, `/admin/*`).
- Real Node.js + `node:sqlite` backend API (`server/index.mjs`) with Zod validation, rate limiting, and audit logging.
- Property search, multi-facet filtering, sorting, and URL-synced query parameters (`/properties`).
- Side-by-side property comparison (`/compare`, persisted in `localStorage`).
- Estimate-only Home Loan EMI calculator (`/emi-calculator`).
- Database-persisted Property Enquiry (`POST /api/enquiries`) and Site Visit Request (`POST /api/site-visits`) forms with explicit consent and honest Pending status.
- Dynamic absolute `/sitemap.xml` and `/robots.txt` generated from configured site URL and published listings.
- `npm run verify` automated public API, form, and SEO suite running against an isolated temporary SQLite database.
- Supabase PostgreSQL + RLS migration schema (`supabase/migrations/001_initial_schema.sql`).

## Integrations Requiring Configuration (Disabled Until Keys/Details Provided)
- **WhatsApp Deep Links:** Activates automatically once a verified WhatsApp number is saved in `/admin/settings`.
- **Automated Email Notifications (`RESEND_API_KEY`):** Enquiry endpoint records whether email delivery is configured (`emailNotified: false` until configured).
- **Interactive Map Provider (`NEXT_PUBLIC_MAP_PROVIDER_KEY`):** Location pages display verified coordinate notices and avoid rendering fake interactive maps when credentials/coordinates are absent.
- **Consent-Aware Analytics (`VITE_ANALYTICS_ID`):** Wrapper does not load or transmit PII without ID and user consent.
- **Customer Accounts / Online Booking / Payments:** Intentionally disabled (`false`) in `business.features`.
