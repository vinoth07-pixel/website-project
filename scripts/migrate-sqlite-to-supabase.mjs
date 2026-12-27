// Migrates all existing localhost SQLite public & lead data into Supabase Postgres.
// Preserves record IDs so every foreign-key relationship stays intact.
// Idempotent: uses PostgREST merge-duplicates on primary key `id`.
import { db } from '../server/db.mjs';

const SUPABASE_URL = (process.env.SUPABASE_URL || '').replace(/\/+$/, '');
const SUPABASE_KEY =
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY || '';

if (!SUPABASE_URL || !SUPABASE_KEY) {
  console.error(
    'Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY before running this migration.\n' +
      'Example: $env:SUPABASE_URL="https://xxxx.supabase.co"; $env:SUPABASE_SERVICE_ROLE_KEY="..."; node scripts/migrate-sqlite-to-supabase.mjs'
  );
  process.exit(1);
}

const TABLES = [
  'business_settings',
  'locations',
  'projects',
  'properties',
  'property_images',
  'property_documents',
  'project_units',
  'enquiries',
  'site_visits',
  'leads',
  'testimonials',
  'audit_logs',
];

const BOOLEAN_COLUMNS = new Set([
  'is_approximate', 'verified', 'featured', 'published', 'is_sample',
  'is_rendering', 'public_access', 'consent', 'consent_confirmed',
]);
const JSON_COLUMNS = new Set([
  'setting_value', 'amenities_json', 'highlights_json', 'faqs_json', 'payload',
]);
const TIMESTAMP_COLUMNS = new Set(['created_at', 'updated_at', 'reserved_until', 'next_follow_up']);

function normalizeRow(table, row) {
  const out = {};
  for (const [key, value] of Object.entries(row)) {
    if (value === undefined) continue;
    if (BOOLEAN_COLUMNS.has(key)) {
      out[key] = Boolean(value);
    } else if (JSON_COLUMNS.has(key)) {
      if (value === null || value === '') {
        out[key] = JSON_COLUMNS.has('setting_value') && key === 'setting_value' ? {} : [];
      } else if (typeof value === 'string') {
        try {
          out[key] = JSON.parse(value);
        } catch {
          out[key] = key === 'payload' ? null : [];
        }
      } else {
        out[key] = value;
      }
    } else if (TIMESTAMP_COLUMNS.has(key) && typeof value === 'string' && /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}/.test(value)) {
      out[key] = value.replace(' ', 'T') + (value.endsWith('Z') ? '' : 'Z');
    } else if (table === 'audit_logs' && key === 'actor_id') {
      // Supabase profiles references auth.users; admin accounts are removed.
      out[key] = null;
    } else {
      out[key] = value;
    }
  }
  return out;
}

async function upsert(table, rows) {
  const url = `${SUPABASE_URL}/rest/v1/${table}?on_conflict=id`;
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      apikey: SUPABASE_KEY,
      Authorization: `Bearer ${SUPABASE_KEY}`,
      'Content-Type': 'application/json',
      Prefer: 'resolution=merge-duplicates,return=minimal',
    },
    body: JSON.stringify(rows),
  });
  if (!res.ok) {
    throw new Error(`Failed to migrate ${table} (${res.status}): ${await res.text()}`);
  }
}

let total = 0;
for (const table of TABLES) {
  const rows = db.prepare(`SELECT * FROM ${table}`).all();
  if (rows.length === 0) {
    console.log(`- ${table}: 0 rows (skipped)`);
    continue;
  }
  const normalized = rows.map((r) => normalizeRow(table, r));
  for (let i = 0; i < normalized.length; i += 100) {
    await upsert(table, normalized.slice(i, i + 100));
  }
  console.log(`- ${table}: ${rows.length} rows migrated`);
  total += rows.length;
}

const skippedProfiles = db.prepare('SELECT COUNT(*) as count FROM profiles').get().count;
console.log(
  `\nMigration complete: ${total} rows across ${TABLES.length} tables. ` +
    `Skipped ${skippedProfiles} legacy admin profile row(s) (admin login removed; Supabase profiles requires auth.users).`
);
