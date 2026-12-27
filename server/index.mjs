import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { loadEnvFile } from './env.mjs';
loadEnvFile();

import { db } from './db.mjs';
import { checkRateLimit } from './auth.mjs';
import {
  buildRobotsTxt,
  buildSitemapXml,
  enquirySchema,
  filterProjects,
  filterProperties,
  getSiteOrigin,
  hydrateProject as hydrateProjectRow,
  hydrateProperty as hydratePropertyRow,
  normalizeBusinessProfile,
  normalizeLocation,
  siteVisitSchema,
} from './public-logic.mjs';

const PORT = Number(process.env.API_PORT || 3001);
const DIST_DIR = path.resolve(process.cwd(), 'dist');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
};

function sendJson(res, status, data, extraHeaders = {}) {
  const body = JSON.stringify(data);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'SAMEORIGIN',
    ...extraHeaders,
  });
  res.end(body);
}

async function readJsonBody(req, maxBytes = 1024 * 1024) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > maxBytes) {
        reject(new Error('PAYLOAD_TOO_LARGE'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf8');
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        reject(new Error('INVALID_JSON'));
      }
    });
    req.on('error', reject);
  });
}

function getClientIp(req) {
  return (
    req.headers['x-forwarded-for']?.toString().split(',')[0]?.trim() ||
    req.socket.remoteAddress ||
    'unknown'
  );
}

function getBusinessProfile() {
  const row = db
    .prepare(`SELECT setting_value FROM business_settings WHERE setting_key = 'business_profile'`)
    .get();
  return normalizeBusinessProfile(row ? JSON.parse(row.setting_value) : null);
}

function hydrateProperty(row) {
  if (!row) return null;
  const images = db
    .prepare(
      `SELECT id, image_url, alt_text, caption, is_rendering, sort_order FROM property_images WHERE property_id = ? ORDER BY sort_order ASC`
    )
    .all(row.id);
  const project = row.project_id
    ? db
        .prepare(
          `SELECT id, name, slug, project_status, rera_id, rera_authority, rera_url, verified, amenities_json FROM projects WHERE id = ?`
        )
        .get(row.project_id)
    : null;
  const documents = db
    .prepare(
      `SELECT id, document_name, document_url, document_type FROM property_documents WHERE (property_id = ? OR project_id = ?) AND public_access = 1`
    )
    .all(row.id, row.project_id || '');

  return hydratePropertyRow(row, { images, project, documents });
}

function hydrateProject(row) {
  if (!row) return null;
  const units = db
    .prepare(
      `SELECT id, unit_number, unit_type, floor, area, area_unit, price, status FROM project_units WHERE project_id = ? ORDER BY floor ASC, unit_number ASC`
    )
    .all(row.id);
  const linkedProperties = db
    .prepare(
      `SELECT * FROM properties WHERE project_id = ? AND published = 1 ORDER BY featured DESC, created_at DESC`
    )
    .all(row.id)
    .map(hydrateProperty);
  const documents = db
    .prepare(
      `SELECT id, document_name, document_url, document_type FROM property_documents WHERE project_id = ? AND public_access = 1`
    )
    .all(row.id);

  return hydrateProjectRow(row, { units, linkedProperties, documents });
}

function slugify(str) {
  return String(str || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

function uniqueSlug(table, desired, currentId = null) {
  const baseSlug = slugify(desired);
  const existing = db
    .prepare(`SELECT id FROM ${table} WHERE slug = ?`)
    .get(baseSlug);
  if (!existing || existing.id === currentId) return baseSlug;
  return `${baseSlug}-${crypto.randomUUID().slice(0, 6)}`;
}

function serveSitemap(req, res) {
  const origin = getSiteOrigin({ host: req.headers.host, defaultPort: PORT });
  const slugs = {
    properties: db.prepare(`SELECT slug FROM properties WHERE published = 1`).all().map((r) => r.slug),
    projects: db.prepare(`SELECT slug FROM projects WHERE published = 1`).all().map((r) => r.slug),
    locations: db.prepare(`SELECT slug FROM locations`).all().map((r) => r.slug),
  };
  res.writeHead(200, { 'Content-Type': 'application/xml; charset=utf-8' });
  res.end(buildSitemapXml(origin, slugs));
}

function serveRobots(req, res) {
  const origin = getSiteOrigin({ host: req.headers.host, defaultPort: PORT });
  res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end(buildRobotsTxt(origin));
}

async function handleApiRequest(req, res, urlObj) {
  const pathname = urlObj.pathname;
  const method = req.method || 'GET';
  const ip = getClientIp(req);

  // Health
  if (pathname === '/api/health' && method === 'GET') {
    return sendJson(res, 200, { ok: true, timestamp: new Date().toISOString() });
  }

  // Bootstrap Public Payload
  if (pathname === '/api/bootstrap' && method === 'GET') {
    const business = getBusinessProfile();
    const locations = db.prepare(`SELECT * FROM locations ORDER BY name ASC`).all();
    const projects = db
      .prepare(`SELECT * FROM projects WHERE published = 1 ORDER BY featured DESC, created_at DESC`)
      .all()
      .map(hydrateProject);
    const properties = db
      .prepare(`SELECT * FROM properties WHERE published = 1 ORDER BY featured DESC, created_at DESC`)
      .all()
      .map(hydrateProperty);
    const testimonials = db
      .prepare(
        `SELECT t.*, p.name as project_name FROM testimonials t LEFT JOIN projects p ON t.project_id = p.id WHERE t.published = 1 AND t.verified = 1 AND t.consent_confirmed = 1`
      )
      .all();

    return sendJson(res, 200, {
      business,
      locations: locations.map((loc) => normalizeLocation(loc, properties, projects)),
      projects,
      properties,
      testimonials,
    });
  }

  // Public Properties Search & Filter
  if (pathname === '/api/properties' && method === 'GET') {
    const all = db
      .prepare(`SELECT * FROM properties WHERE published = 1`)
      .all()
      .map(hydrateProperty);
    return sendJson(res, 200, filterProperties(all, urlObj.searchParams));
  }

  // Single Property Detail
  if (pathname.startsWith('/api/properties/') && method === 'GET') {
    const slug = pathname.replace('/api/properties/', '').trim();
    const row = db
      .prepare(`SELECT * FROM properties WHERE slug = ? AND published = 1`)
      .get(slug);
    if (!row) return sendJson(res, 404, { error: 'Property not found.' });
    return sendJson(res, 200, { property: hydrateProperty(row) });
  }

  // Projects Index & Detail
  if (pathname === '/api/projects' && method === 'GET') {
    const all = db
      .prepare(`SELECT * FROM projects WHERE published = 1 ORDER BY featured DESC, created_at DESC`)
      .all()
      .map(hydrateProject);
    return sendJson(res, 200, filterProjects(all, urlObj.searchParams));
  }

  if (pathname.startsWith('/api/projects/') && method === 'GET') {
    const slug = pathname.replace('/api/projects/', '').trim();
    const row = db
      .prepare(`SELECT * FROM projects WHERE slug = ? AND published = 1`)
      .get(slug);
    if (!row) return sendJson(res, 404, { error: 'Project not found.' });
    return sendJson(res, 200, { project: hydrateProject(row) });
  }

  // Locations Index & Detail
  if (pathname.startsWith('/api/locations/') && method === 'GET') {
    const slug = pathname.replace('/api/locations/', '').trim();
    const loc = db.prepare(`SELECT * FROM locations WHERE slug = ?`).get(slug);
    if (!loc) return sendJson(res, 404, { error: 'Location not found.' });
    const projects = db
      .prepare(`SELECT * FROM projects WHERE location_id = ? AND published = 1`)
      .all(loc.id)
      .map(hydrateProject);
    const properties = db
      .prepare(`SELECT * FROM properties WHERE location_id = ? AND published = 1`)
      .all(loc.id)
      .map(hydrateProperty);
    return sendJson(res, 200, {
      location: {
        ...loc,
        verified: Boolean(loc.verified),
        is_approximate: Boolean(loc.is_approximate),
      },
      projects,
      properties,
    });
  }

  // Public Enquiry Submission
  if (pathname === '/api/enquiries' && method === 'POST') {
    if (!checkRateLimit(`enq:${ip}`, 15, 60_000)) {
      return sendJson(res, 429, { error: 'Too many requests. Please try again in a minute.' });
    }
    const body = await readJsonBody(req);
    const parsed = enquirySchema.safeParse(body);
    if (!parsed.success) {
      return sendJson(res, 400, {
        error: 'Validation failed.',
        fieldErrors: parsed.error.flatten().fieldErrors,
      });
    }
    const data = parsed.data;
    const enquiryId = crypto.randomUUID();
    const leadId = crypto.randomUUID();

    db.prepare(
      `INSERT INTO enquiries (id, customer_name, phone, email, project_id, property_id, budget, message, source_page, preferred_contact, status, consent)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'New', 1)`
    ).run(
      enquiryId,
      data.customer_name,
      data.phone,
      data.email || null,
      data.project_id || null,
      data.property_id || null,
      data.budget || null,
      data.message,
      data.source_page,
      data.preferred_contact
    );

    db.prepare(
      `INSERT INTO leads (id, enquiry_id, lead_status, priority) VALUES (?, ?, 'New', 'Normal')`
    ).run(leadId, enquiryId);

    return sendJson(res, 201, {
      ok: true,
      id: enquiryId,
      status: 'New',
      emailNotified: Boolean(process.env.RESEND_API_KEY && process.env.ENQUIRY_TO_EMAIL),
      message: 'Your enquiry has been securely recorded in our system.',
    });
  }

  // Public Site Visit Request
  if (pathname === '/api/site-visits' && method === 'POST') {
    if (!checkRateLimit(`visit:${ip}`, 15, 60_000)) {
      return sendJson(res, 429, { error: 'Too many requests. Please try again shortly.' });
    }
    const body = await readJsonBody(req);
    const parsed = siteVisitSchema.safeParse(body);
    if (!parsed.success) {
      return sendJson(res, 400, {
        error: 'Validation failed.',
        fieldErrors: parsed.error.flatten().fieldErrors,
      });
    }
    const data = parsed.data;
    const visitId = crypto.randomUUID();

    db.prepare(
      `INSERT INTO site_visits (id, customer_name, phone, email, project_id, property_id, preferred_date, preferred_time, visitors_count, visit_mode, status, notes, consent)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'Pending', ?, 1)`
    ).run(
      visitId,
      data.customer_name,
      data.phone,
      data.email || null,
      data.project_id || null,
      data.property_id || null,
      data.preferred_date,
      data.preferred_time,
      data.visitors_count,
      data.visit_mode,
      data.notes || null
    );

    return sendJson(res, 201, {
      ok: true,
      id: visitId,
      status: 'Pending',
      message:
        'Your site-visit request is recorded as Pending Confirmation until our team verifies slot availability.',
    });
  }

  return sendJson(res, 404, { error: 'API route not found.' });
}

function serveStatic(req, res, pathname) {
  if (!fs.existsSync(DIST_DIR)) {
    return sendJson(res, 404, { error: 'Frontend bundle not built. Run npm run build.' });
  }
  let decoded = pathname;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    decoded = '/';
  }
  const candidate = path.resolve(DIST_DIR, `.${decoded === '/' ? '/index.html' : decoded}`);
  let filePath = candidate.startsWith(DIST_DIR + path.sep) ? candidate : path.join(DIST_DIR, 'index.html');
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    filePath = path.join(DIST_DIR, 'index.html');
  }
  const ext = path.extname(filePath).toLowerCase();
  res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
  fs.createReadStream(filePath).pipe(res);
}

const server = http.createServer(async (req, res) => {
  try {
    const urlObj = new URL(req.url || '/', `http://${req.headers.host || '127.0.0.1'}`);
    if (urlObj.pathname.startsWith('/api/')) {
      await handleApiRequest(req, res, urlObj);
      return;
    }
    if (urlObj.pathname === '/sitemap.xml' && req.method === 'GET') {
      return serveSitemap(req, res);
    }
    if (urlObj.pathname === '/robots.txt' && req.method === 'GET') {
      return serveRobots(req, res);
    }
    serveStatic(req, res, urlObj.pathname);
  } catch (err) {
    if (err.message === 'PAYLOAD_TOO_LARGE') {
      return sendJson(res, 413, { error: 'Payload too large.' });
    }
    if (err.message === 'INVALID_JSON') {
      return sendJson(res, 400, { error: 'Malformed JSON body.' });
    }
    console.error('[API Error]', err);
    return sendJson(res, 500, { error: 'Internal server error.' });
  }
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`INSYRAA API server listening at http://127.0.0.1:${PORT}`);
});
