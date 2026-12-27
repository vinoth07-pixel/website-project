// Supabase PostgREST implementation of the public API data store.
// Mirrors the exact response shapes produced by server/index.mjs (SQLite).
import crypto from 'node:crypto';
import {
  hydrateProject,
  hydrateProperty,
  normalizeBusinessProfile,
  normalizeLocation,
} from '../server/public-logic.mjs';

const IMAGE_COLUMNS = `id,image_url,alt_text,caption,is_rendering,sort_order`;
const PROJECT_SUMMARY_COLUMNS = `id,name,slug,project_status,rera_id,rera_authority,rera_url,verified,amenities_json`;
const DOC_COLUMNS = `id,document_name,document_url,document_type`;
const UNIT_COLUMNS = `id,unit_number,unit_type,floor,area,area_unit,price,status`;

const NUMERIC_FIELDS = [
  'price', 'bhk', 'bedrooms', 'bathrooms', 'built_up_area', 'carpet_area',
  'plot_area', 'floor', 'total_floors', 'latitude', 'longitude', 'area',
  'visitors_count',
];

function coerceNumbers(row) {
  if (!row) return row;
  const out = { ...row };
  for (const key of NUMERIC_FIELDS) {
    if (key in out && out[key] !== null && out[key] !== undefined && out[key] !== '') {
      const num = Number(out[key]);
      if (!Number.isNaN(num)) out[key] = num;
    }
  }
  return out;
}

function isConfigured() {
  return Boolean(
    process.env.SUPABASE_URL &&
      (process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY)
  );
}

async function sb(table, { query = '', method = 'GET', body, prefer } = {}) {
  if (!isConfigured()) {
    const err = new Error('DATABASE_NOT_CONFIGURED');
    err.status = 503;
    throw err;
  }
  const origin = process.env.SUPABASE_URL.replace(/\/+$/, '');
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY;
  const url = `${origin}/rest/v1/${table}${query ? `?${query}` : ''}`;
  const res = await fetch(url, {
    method,
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      'Content-Type': 'application/json',
      ...(prefer ? { Prefer: prefer } : {}),
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  if (!res.ok) {
    const detail = await res.text().catch(() => '');
    const err = new Error(`Supabase ${method} ${table} failed (${res.status}): ${detail}`);
    err.status = 502;
    throw err;
  }
  const text = await res.text();
  return text ? JSON.parse(text) : null;
}

async function select(table, columns = '*', filter = '') {
  const q = `select=${encodeURIComponent(columns)}${filter ? `&${filter}` : ''}`;
  const rows = await sb(table, { query: q });
  return Array.isArray(rows) ? rows.map(coerceNumbers) : [];
}

async function loadAll() {
  const [settings, locations, projectRows, propertyRows, images, documents, units, testimonials] =
    await Promise.all([
      select('business_settings', 'setting_key,setting_value', `setting_key=eq.${encodeURIComponent('business_profile')}`),
      select('locations'),
      select('projects', '*', 'published=eq.true&order=featured.desc,created_at.desc'),
      select('properties', '*', 'published=eq.true&order=featured.desc,created_at.desc'),
      select('property_images', IMAGE_COLUMNS),
      select('property_documents', DOC_COLUMNS, 'public_access=eq.true'),
      select('project_units', UNIT_COLUMNS),
      select(
        'testimonials',
        '*,projects!testimonials_project_id_fkey(name)',
        'published=eq.true&verified=eq.true&consent_confirmed=eq.true'
      ),
    ]);

  const imagesByProperty = new Map();
  for (const im of images) {
    if (!imagesByProperty.has(im.property_id)) imagesByProperty.set(im.property_id, []);
    imagesByProperty.get(im.property_id).push(im);
  }
  const docsByProperty = new Map();
  const docsByProject = new Map();
  for (const doc of documents) {
    if (doc.property_id) {
      if (!docsByProperty.has(doc.property_id)) docsByProperty.set(doc.property_id, []);
      docsByProperty.get(doc.property_id).push(doc);
    }
    if (doc.project_id) {
      if (!docsByProject.has(doc.project_id)) docsByProject.set(doc.project_id, []);
      docsByProject.get(doc.project_id).push(doc);
    }
  }
  const unitsByProject = new Map();
  for (const u of units) {
    if (!unitsByProject.has(u.project_id)) unitsByProject.set(u.project_id, []);
    unitsByProject.get(u.project_id).push(u);
  }
  const projectById = new Map(projectRows.map((p) => [p.id, p]));

  const hydrateProp = (row) =>
    hydrateProperty(row, {
      images: imagesByProperty.get(row.id) || [],
      project: row.project_id ? projectById.get(row.project_id) || null : null,
      documents: docsByProperty.get(row.id) || [],
    });

  const properties = propertyRows.map(hydrateProp);
  const projects = projectRows.map((row) =>
    hydrateProject(row, {
      units: unitsByProject.get(row.id) || [],
      linkedProperties: properties.filter(
        (p) => p.project_id === row.id && p.published
      ),
      documents: docsByProject.get(row.id) || [],
    })
  );

  const setting = settings[0];
  const business = normalizeBusinessProfile(
    setting ? (typeof setting.setting_value === 'string' ? JSON.parse(setting.setting_value) : setting.setting_value) : null
  );

  const normalizedLocations = locations.map((loc) =>
    normalizeLocation(loc, properties, projects)
  );
  const normalizedTestimonials = testimonials.map((t) => {
    const rel = t.projects || t.project;
    const { projects: _ignored, ...rest } = t;
    return { ...rest, project_name: rel?.name || null };
  });

  return { business, locations: normalizedLocations, projects, properties, testimonials: normalizedTestimonials };
}

export const supabaseStore = {
  isConfigured,

  async getBootstrap() {
    const data = await loadAll();
    return data;
  },

  async getProperties() {
    return (await loadAll()).properties;
  },

  async getProjects() {
    return (await loadAll()).projects;
  },

  async getSitemapSlugs() {
    const [properties, projects, locations] = await Promise.all([
      select('properties', 'slug', 'published=eq.true'),
      select('projects', 'slug', 'published=eq.true'),
      select('locations', 'slug'),
    ]);
    return {
      properties: properties.map((r) => r.slug),
      projects: projects.map((r) => r.slug),
      locations: locations.map((r) => r.slug),
    };
  },

  async createEnquiry(data) {
    const [created] = await sb('enquiries', {
      method: 'POST',
      prefer: 'return=representation',
      body: {
        id: crypto.randomUUID(),
        customer_name: data.customer_name,
        phone: data.phone,
        email: data.email || null,
        project_id: data.project_id || null,
        property_id: data.property_id || null,
        budget: data.budget || null,
        message: data.message,
        source_page: data.source_page,
        preferred_contact: data.preferred_contact,
        status: 'New',
        consent: true,
      },
    });
    await sb('leads', {
      method: 'POST',
      body: { id: crypto.randomUUID(), enquiry_id: created.id, lead_status: 'New', priority: 'Normal' },
    });
    return created.id;
  },

  async createSiteVisit(data) {
    const [created] = await sb('site_visits', {
      method: 'POST',
      prefer: 'return=representation',
      body: {
        id: crypto.randomUUID(),
        customer_name: data.customer_name,
        phone: data.phone,
        email: data.email || null,
        project_id: data.project_id || null,
        property_id: data.property_id || null,
        preferred_date: data.preferred_date,
        preferred_time: data.preferred_time,
        visitors_count: data.visitors_count,
        visit_mode: data.visit_mode,
        status: 'Pending',
        notes: data.notes || null,
        consent: true,
      },
    });
    return created.id;
  },
};
