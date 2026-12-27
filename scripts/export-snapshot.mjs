// Exports the exact current SQLite public dataset to api/data/snapshot.json.
// Used as a read-only parity fallback on Vercel until Supabase credentials are configured.
import fs from 'node:fs';
import path from 'node:path';
import { db } from '../server/db.mjs';
import {
  buildRobotsTxt,
  buildSitemapXml,
  hydrateProject,
  hydrateProperty,
  normalizeBusinessProfile,
  normalizeLocation,
} from '../server/public-logic.mjs';

const IMAGE_COLUMNS = `id, image_url, alt_text, caption, is_rendering, sort_order`;
const PROJECT_SUMMARY_COLUMNS = `id, name, slug, project_status, rera_id, rera_authority, rera_url, verified, amenities_json`;
const DOC_COLUMNS = `id, document_name, document_url, document_type`;
const UNIT_COLUMNS = `id, unit_number, unit_type, floor, area, area_unit, price, status`;

function buildProperty(row) {
  const images = db
    .prepare(`SELECT ${IMAGE_COLUMNS} FROM property_images WHERE property_id = ? ORDER BY sort_order ASC`)
    .all(row.id);
  const project = row.project_id
    ? db.prepare(`SELECT ${PROJECT_SUMMARY_COLUMNS} FROM projects WHERE id = ?`).get(row.project_id)
    : null;
  const documents = db
    .prepare(
      `SELECT ${DOC_COLUMNS} FROM property_documents WHERE (property_id = ? OR project_id = ?) AND public_access = 1`
    )
    .all(row.id, row.project_id || '');
  return hydrateProperty(row, { images, project, documents });
}

function buildProject(row) {
  const units = db
    .prepare(`SELECT ${UNIT_COLUMNS} FROM project_units WHERE project_id = ? ORDER BY floor ASC, unit_number ASC`)
    .all(row.id);
  const linkedProperties = db
    .prepare(`SELECT * FROM properties WHERE project_id = ? AND published = 1 ORDER BY featured DESC, created_at DESC`)
    .all(row.id)
    .map(buildProperty);
  const documents = db
    .prepare(`SELECT ${DOC_COLUMNS} FROM property_documents WHERE project_id = ? AND public_access = 1`)
    .all(row.id);
  return hydrateProject(row, { units, linkedProperties, documents });
}

const setting = db
  .prepare(`SELECT setting_value FROM business_settings WHERE setting_key = 'business_profile'`)
  .get();

const properties = db
  .prepare(`SELECT * FROM properties WHERE published = 1 ORDER BY featured DESC, created_at DESC`)
  .all()
  .map(buildProperty);
const projects = db
  .prepare(`SELECT * FROM projects WHERE published = 1 ORDER BY featured DESC, created_at DESC`)
  .all()
  .map(buildProject);
const locations = db
  .prepare(`SELECT * FROM locations ORDER BY name ASC`)
  .all()
  .map((loc) => normalizeLocation(loc, properties, projects));
const testimonials = db
  .prepare(
    `SELECT t.*, p.name as project_name FROM testimonials t LEFT JOIN projects p ON t.project_id = p.id WHERE t.published = 1 AND t.verified = 1 AND t.consent_confirmed = 1`
  )
  .all();

const snapshot = {
  generatedAt: new Date().toISOString(),
  business: normalizeBusinessProfile(setting ? JSON.parse(setting.setting_value) : null),
  locations,
  projects,
  properties,
  testimonials,
  sitemap: {
    properties: properties.map((p) => p.slug),
    projects: projects.map((p) => p.slug),
    locations: locations.map((l) => l.slug),
  },
};

const outPath = path.resolve(process.cwd(), 'api', 'data', 'snapshot.json');
fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, JSON.stringify(snapshot, null, 2) + '\n');

// Keep static public/sitemap.xml and public/robots.txt aligned with the production origin.
const origin = (process.env.VITE_SITE_URL || 'https://website-project-j46c.vercel.app').replace(/\/+$/, '');
fs.writeFileSync(path.resolve(process.cwd(), 'public', 'sitemap.xml'), buildSitemapXml(origin, snapshot.sitemap));
fs.writeFileSync(path.resolve(process.cwd(), 'public', 'robots.txt'), buildRobotsTxt(origin));

console.log(
  `Exported public snapshot to ${path.relative(process.cwd(), outPath)} ` +
    `(${properties.length} properties, ${projects.length} projects, ${locations.length} locations) and refreshed public SEO files for ${origin}`
);
