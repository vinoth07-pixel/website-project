// Single Vercel Function serving all public API routes plus dynamic sitemap.xml and robots.txt.
// Uses Supabase Postgres when configured; otherwise serves the exact localhost data snapshot read-only.
import { checkRateLimit } from '../server/auth.mjs';
import {
  buildRobotsTxt,
  buildSitemapXml,
  enquirySchema,
  filterProjects,
  filterProperties,
  getSiteOrigin,
  siteVisitSchema,
} from '../server/public-logic.mjs';
import { supabaseStore } from './supabase-store.mjs';
import { snapshotStore } from './snapshot-store.mjs';

export const config = { runtime: 'nodejs22.x', maxDuration: 10 };

const store = supabaseStore.isConfigured() ? supabaseStore : snapshotStore;

function sendJson(status, data) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'SAMEORIGIN',
    },
  });
}

function getClientIp(request) {
  return (
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    request.headers.get('x-real-ip') ||
    'unknown'
  );
}

function getOrigin(request) {
  const host = request.headers.get('host');
  return getSiteOrigin({
    configuredSiteUrl: process.env.VITE_SITE_URL,
    host: host ? `https://${host}` : new URL(request.url).origin,
  });
}

async function readBody(request) {
  try {
    const text = await request.text();
    return text ? JSON.parse(text) : {};
  } catch {
    const err = new Error('INVALID_JSON');
    err.status = 400;
    throw err;
  }
}

export async function handleRequest(request) {
  try {
    const url = new URL(request.url);
    let pathname = url.pathname;
    const method = request.method || 'GET';
    const ip = getClientIp(request);

    // Handle local/dev rewrites where the function is invoked at /api/index
    if (pathname === '/api/index' || pathname === '/api/index.mjs') {
      const forwarded = request.headers.get('x-forwarded-url');
      if (forwarded) pathname = new URL(forwarded, url.origin).pathname;
    }

    if ((pathname === '/sitemap.xml' || pathname === '/api/sitemap.xml') && method === 'GET') {
      const slugs = await store.getSitemapSlugs();
      return new Response(buildSitemapXml(getOrigin(request), slugs), {
        status: 200,
        headers: { 'Content-Type': 'application/xml; charset=utf-8' },
      });
    }

    if ((pathname === '/robots.txt' || pathname === '/api/robots.txt') && method === 'GET') {
      return new Response(buildRobotsTxt(getOrigin(request)), {
        status: 200,
        headers: { 'Content-Type': 'text/plain; charset=utf-8' },
      });
    }

    if (pathname === '/api/health' && method === 'GET') {
      return sendJson(200, { ok: true, timestamp: new Date().toISOString() });
    }

    if (pathname === '/api/bootstrap' && method === 'GET') {
      return sendJson(200, await store.getBootstrap());
    }

    if (pathname === '/api/properties' && method === 'GET') {
      const all = await store.getProperties();
      return sendJson(200, filterProperties(all, url.searchParams));
    }

    if (pathname.startsWith('/api/properties/') && method === 'GET') {
      const slug = pathname.replace('/api/properties/', '').trim();
      const property = (await store.getProperties()).find((p) => p.slug === slug && p.published);
      if (!property) return sendJson(404, { error: 'Property not found.' });
      return sendJson(200, { property });
    }

    if (pathname === '/api/projects' && method === 'GET') {
      const all = await store.getProjects();
      return sendJson(200, filterProjects(all, url.searchParams));
    }

    if (pathname.startsWith('/api/projects/') && method === 'GET') {
      const slug = pathname.replace('/api/projects/', '').trim();
      const project = (await store.getProjects()).find((p) => p.slug === slug && p.published);
      if (!project) return sendJson(404, { error: 'Project not found.' });
      return sendJson(200, { project });
    }

    if (pathname.startsWith('/api/locations/') && method === 'GET') {
      const slug = pathname.replace('/api/locations/', '').trim();
      const boot = await store.getBootstrap();
      const location = boot.locations.find((l) => l.slug === slug);
      if (!location) return sendJson(404, { error: 'Location not found.' });
      const projects = boot.projects.filter((p) => p.location_id === location.id && p.published);
      const properties = boot.properties.filter((pr) => pr.location_id === location.id && pr.published);
      const { property_count: _propertyCount, project_count: _projectCount, ...locationFields } = location;
      return sendJson(200, {
        location: {
          ...locationFields,
          verified: Boolean(location.verified),
          is_approximate: Boolean(location.is_approximate),
        },
        projects,
        properties,
      });
    }

    if (pathname === '/api/enquiries' && method === 'POST') {
      if (!checkRateLimit(`enq:${ip}`, 15, 60_000)) {
        return sendJson(429, { error: 'Too many requests. Please try again in a minute.' });
      }
      const parsed = enquirySchema.safeParse(await readBody(request));
      if (!parsed.success) {
        return sendJson(400, {
          error: 'Validation failed.',
          fieldErrors: parsed.error.flatten().fieldErrors,
        });
      }
      const id = await store.createEnquiry(parsed.data);
      return sendJson(201, {
        ok: true,
        id,
        status: 'New',
        emailNotified: Boolean(process.env.RESEND_API_KEY && process.env.ENQUIRY_TO_EMAIL),
        message: 'Your enquiry has been securely recorded in our system.',
      });
    }

    if (pathname === '/api/site-visits' && method === 'POST') {
      if (!checkRateLimit(`visit:${ip}`, 15, 60_000)) {
        return sendJson(429, { error: 'Too many requests. Please try again shortly.' });
      }
      const parsed = siteVisitSchema.safeParse(await readBody(request));
      if (!parsed.success) {
        return sendJson(400, {
          error: 'Validation failed.',
          fieldErrors: parsed.error.flatten().fieldErrors,
        });
      }
      const id = await store.createSiteVisit(parsed.data);
      return sendJson(201, {
        ok: true,
        id,
        status: 'Pending',
        message:
          'Your site-visit request is recorded as Pending Confirmation until our team verifies slot availability.',
      });
    }

    return sendJson(404, { error: 'API route not found.' });
  } catch (err) {
    if (err?.message === 'INVALID_JSON') {
      return sendJson(400, { error: 'Malformed JSON body.' });
    }
    if (err?.status) {
      return sendJson(err.status, { error: err.message });
    }
    console.error('[Vercel API Error]', err);
    return sendJson(500, { error: 'Internal server error.' });
  }
}

export default { fetch: handleRequest };
