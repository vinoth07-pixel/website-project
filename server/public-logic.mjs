import { z } from 'zod';

export const STATIC_SITEMAP_PATHS = [
  '/',
  '/properties',
  '/projects',
  '/locations',
  '/residential',
  '/apartments',
  '/villas',
  '/commercial',
  '/plots',
  '/upcoming-projects',
  '/about',
  '/process',
  '/gallery',
  '/compare',
  '/emi-calculator',
  '/book-site-visit',
  '/contact',
  '/privacy',
  '/terms',
  '/disclaimer',
];

export const enquirySchema = z.object({
  customer_name: z.string().trim().min(2, 'Full name is required (min 2 chars).').max(120),
  phone: z
    .string()
    .trim()
    .refine((v) => {
      const digits = v.replace(/\D/g, '');
      return digits.length >= 10 && digits.length <= 15;
    }, 'Enter a valid 10–15 digit phone number.'),
  email: z
    .string()
    .trim()
    .email('Enter a valid email address.')
    .optional()
    .or(z.literal('')),
  project_id: z.string().optional().nullable(),
  property_id: z.string().optional().nullable(),
  budget: z.string().max(80).optional().nullable(),
  preferred_contact: z.string().max(60).optional().default('Phone / WhatsApp'),
  message: z.string().trim().min(10, 'Please enter at least 10 characters.').max(2000),
  source_page: z.string().max(200).optional().default('/'),
  consent: z.literal(true, {
    errorMap: () => ({ message: 'Consent is required to submit your enquiry.' }),
  }),
});

export const siteVisitSchema = z.object({
  customer_name: z.string().trim().min(2, 'Full name is required.').max(120),
  phone: z
    .string()
    .trim()
    .refine((v) => {
      const digits = v.replace(/\D/g, '');
      return digits.length >= 10 && digits.length <= 15;
    }, 'Enter a valid 10–15 digit phone number.'),
  email: z.string().trim().email('Enter a valid email.').optional().or(z.literal('')),
  project_id: z.string().optional().nullable(),
  property_id: z.string().optional().nullable(),
  preferred_date: z.string().min(8, 'Please choose a preferred date.'),
  preferred_time: z.string().min(2, 'Please choose a preferred time slot.'),
  visitors_count: z.coerce.number().int().min(1).max(20).optional().default(1),
  visit_mode: z.string().max(80).optional().default('In-Person Walkthrough'),
  notes: z.string().max(1000).optional().nullable(),
  consent: z.literal(true, {
    errorMap: () => ({ message: 'Consent is required to request a site visit.' }),
  }),
});

export function parseJsonValue(value, fallback) {
  if (value === null || value === undefined || value === '') return fallback;
  if (Array.isArray(value) || typeof value === 'object') return value;
  try {
    return JSON.parse(value);
  } catch {
    return fallback;
  }
}

export function normalizeBusinessProfile(parsed) {
  if (!parsed) return {};
  // Automatically disable expired announcement
  if (parsed.announcement?.enabled && parsed.announcement?.expiresAt) {
    const exp = Date.parse(parsed.announcement.expiresAt);
    if (!Number.isNaN(exp) && Date.now() > exp) {
      parsed.announcement.enabled = false;
    }
  }
  return parsed;
}

export function pickProjectSummary(row) {
  if (!row) return null;
  return {
    id: row.id,
    name: row.name,
    slug: row.slug,
    project_status: row.project_status,
    rera_id: row.rera_id,
    rera_authority: row.rera_authority,
    rera_url: row.rera_url,
    verified: row.verified,
    amenities_json: row.amenities_json,
  };
}

export function hydrateProperty(row, { images = [], project = null, documents = [] } = {}) {
  if (!row) return null;
  const sortedImages = [...images].sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0));
  return {
    ...row,
    is_sample: Boolean(row.is_sample),
    featured: Boolean(row.featured),
    verified: Boolean(row.verified),
    published: Boolean(row.published),
    images: sortedImages.map((im) => ({ ...im, is_rendering: Boolean(im.is_rendering) })),
    primary_image: sortedImages[0]?.image_url || '/images/insyraa-villa.jpg',
    project: project
      ? {
          ...pickProjectSummary(project),
          verified: Boolean(project.verified),
          amenities: parseJsonValue(project.amenities_json, []),
        }
      : null,
    documents,
  };
}

export function hydrateProject(
  row,
  { units = [], linkedProperties = [], documents = [] } = {}
) {
  if (!row) return null;
  const sortedUnits = [...units].sort(
    (a, b) => (a.floor ?? 0) - (b.floor ?? 0) || String(a.unit_number).localeCompare(String(b.unit_number))
  );
  return {
    ...row,
    is_sample: Boolean(row.is_sample),
    featured: Boolean(row.featured),
    verified: Boolean(row.verified),
    published: Boolean(row.published),
    amenities: parseJsonValue(row.amenities_json, []),
    highlights: parseJsonValue(row.highlights_json, []),
    faqs: parseJsonValue(row.faqs_json, []),
    units: sortedUnits,
    available_units_count: sortedUnits.filter((u) => u.status === 'Available').length,
    properties: linkedProperties,
    documents,
  };
}

export function normalizeLocation(loc, properties = [], projects = []) {
  return {
    ...loc,
    verified: Boolean(loc.verified),
    is_approximate: Boolean(loc.is_approximate),
    property_count: properties.filter((pr) => pr.location_id === loc.id || pr.location === loc.name).length,
    project_count: projects.filter((pj) => pj.location_id === loc.id || pj.location === loc.name).length,
  };
}

export function filterProperties(all, searchParams) {
  const q = (searchParams.get('q') || '').trim().toLowerCase();
  const category = (searchParams.get('category') || '').trim();
  const location = (searchParams.get('location') || '').trim().toLowerCase();
  const projectSlug = (searchParams.get('project') || '').trim().toLowerCase();
  const status = (searchParams.get('status') || '').trim();
  const possession = (searchParams.get('possession') || '').trim().toLowerCase();
  const bhk = searchParams.get('bhk');
  const minPrice = searchParams.get('minPrice');
  const maxPrice = searchParams.get('maxPrice');
  const minArea = searchParams.get('minArea');
  const sort = searchParams.get('sort') || 'featured';
  const page = Math.max(1, Number(searchParams.get('page') || 1));
  const limit = Math.min(50, Math.max(1, Number(searchParams.get('limit') || 24)));

  let items = all.filter((p) => Boolean(p.published));

  if (q) {
    items = items.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        p.property_type.toLowerCase().includes(q) ||
        (p.project?.name || '').toLowerCase().includes(q)
    );
  }
  if (category && category !== 'All') {
    items = items.filter((p) => p.property_type.toLowerCase() === category.toLowerCase());
  }
  if (location) {
    items = items.filter(
      (p) =>
        p.location.toLowerCase().includes(location) ||
        (p.location_id || '').toLowerCase() === location
    );
  }
  if (projectSlug) {
    items = items.filter(
      (p) =>
        (p.project?.slug || '').toLowerCase() === projectSlug ||
        (p.project_id || '').toLowerCase() === projectSlug
    );
  }
  if (status && status !== 'All') {
    items = items.filter((p) => p.availability_status.toLowerCase() === status.toLowerCase());
  }
  if (possession) {
    items = items.filter((p) => p.possession_status.toLowerCase().includes(possession));
  }
  if (bhk && bhk !== 'All') {
    const bhkNum = Number(bhk);
    if (!Number.isNaN(bhkNum)) {
      items = items.filter((p) => p.bhk === bhkNum);
    }
  }
  if (minPrice) {
    const minP = Number(minPrice);
    if (!Number.isNaN(minP)) items = items.filter((p) => p.price !== null && p.price >= minP);
  }
  if (maxPrice) {
    const maxP = Number(maxPrice);
    if (!Number.isNaN(maxP)) items = items.filter((p) => p.price !== null && p.price <= maxP);
  }
  if (minArea) {
    const minA = Number(minArea);
    if (!Number.isNaN(minA)) {
      items = items.filter((p) => (p.built_up_area || p.plot_area || 0) >= minA);
    }
  }

  if (sort === 'newest') {
    items.sort((a, b) => String(b.created_at).localeCompare(String(a.created_at)));
  } else if (sort === 'price_asc') {
    items.sort((a, b) => (a.price ?? Number.MAX_SAFE_INTEGER) - (b.price ?? Number.MAX_SAFE_INTEGER));
  } else if (sort === 'price_desc') {
    items.sort((a, b) => (b.price ?? -1) - (a.price ?? -1));
  } else if (sort === 'area_desc') {
    items.sort((a, b) => (b.built_up_area || b.plot_area || 0) - (a.built_up_area || a.plot_area || 0));
  } else {
    items.sort((a, b) => Number(b.featured) - Number(a.featured));
  }

  const total = items.length;
  const start = (page - 1) * limit;
  return {
    items: items.slice(start, start + limit),
    total,
    page,
    totalPages: Math.max(1, Math.ceil(total / limit)),
  };
}

export function filterProjects(all, searchParams) {
  const status = (searchParams.get('status') || '').trim();
  const type = (searchParams.get('type') || '').trim();
  const location = (searchParams.get('location') || '').trim().toLowerCase();

  let items = all.filter((p) => Boolean(p.published));

  if (status && status !== 'All') {
    items = items.filter((p) => p.project_status.toLowerCase() === status.toLowerCase());
  }
  if (type && type !== 'All') {
    items = items.filter((p) => p.project_type.toLowerCase() === type.toLowerCase());
  }
  if (location) {
    items = items.filter((p) => p.location.toLowerCase().includes(location));
  }
  return { items };
}

export function getSiteOrigin({ configuredSiteUrl, host, defaultPort } = {}) {
  const configured =
    configuredSiteUrl || process.env.VITE_SITE_URL || process.env.NEXT_PUBLIC_SITE_URL || '';
  if (configured) return configured.replace(/\/+$/, '');

  const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercelProd) return `https://${vercelProd.replace(/^https?:\/\//, '').replace(/\/+$/, '')}`;
  const vercelUrl = process.env.VERCEL_URL;
  if (vercelUrl) return `https://${vercelUrl.replace(/^https?:\/\//, '').replace(/\/+$/, '')}`;
  if (host) return /^https?:\/\//.test(host) ? host.replace(/\/+$/, '') : `http://${host}`;
  return `http://127.0.0.1:${defaultPort || 3001}`;
}

export function buildSitemapXml(origin, slugs = {}) {
  const dynamicPaths = [
    ...(slugs.properties || []).map((s) => `/properties/${s}`),
    ...(slugs.projects || []).map((s) => `/projects/${s}`),
    ...(slugs.locations || []).map((s) => `/locations/${s}`),
  ];
  const urls = [...STATIC_SITEMAP_PATHS, ...dynamicPaths].map(
    (p) => `  <url><loc>${origin}${p}</loc></url>`
  );
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;
}

export function buildRobotsTxt(origin) {
  return `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${origin}/sitemap.xml\n`;
}
