// Parity verification: compares the Vercel serverless handler against the live localhost API.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { handleRequest } from '../api/index.mjs';

const LOCAL = process.env.LOCAL_ORIGIN || 'http://127.0.0.1:3001';
const VERCEL_ORIGIN = 'https://website-project-j46c.vercel.app';

function vercelFetch(p, init = {}) {
  return handleRequest(new Request(VERCEL_ORIGIN + p, init));
}

async function localFetch(p, init = {}) {
  return fetch(LOCAL + p, init);
}

async function assertSameJson(p) {
  const [local, vercel] = await Promise.all([localFetch(p), vercelFetch(p)]);
  assert.equal(local.status, 200, `localhost ${p} should be 200`);
  assert.equal(vercel.status, 200, `vercel ${p} should be 200`);
  const localJson = await local.json();
  const vercelJson = await vercel.json();
  assert.deepEqual(vercelJson, localJson, `Parity mismatch for ${p}`);
  return localJson;
}

async function run() {
  const config = JSON.parse(fs.readFileSync(path.resolve('vercel.json'), 'utf8'));
  assert.equal(config.outputDirectory, 'dist');
  assert.equal(config.functions['api/index.mjs'].runtime, 'nodejs22.x');
  assert.ok(config.rewrites.some((r) => r.source === '/api/(.*)' && r.destination === '/api/index'));
  assert.ok(config.rewrites.some((r) => r.source === '/sitemap.xml' && r.destination === '/api/index'));
  assert.ok(config.rewrites.some((r) => r.source === '/(.*)' && r.destination === '/index.html'));

  assert.equal((await localFetch('/api/health')).status, 200, 'Start localhost server (npm run dev:api) first');

  const boot = await assertSameJson('/api/bootstrap');
  assert.ok(boot.properties.length >= 5);
  assert.ok(boot.projects.length >= 4);
  assert.ok(boot.locations.length >= 4);

  const propSlug = boot.properties[0].slug;
  const projectSlug = boot.projects[0].slug;
  const locationSlug = boot.locations[0].slug;

  await assertSameJson('/api/properties');
  await assertSameJson('/api/properties?category=Villas');
  await assertSameJson('/api/properties?q=solstice&sort=area_desc');
  await assertSameJson(`/api/properties/${propSlug}`);
  await assertSameJson('/api/projects');
  await assertSameJson('/api/projects?status=Proposed');
  await assertSameJson(`/api/projects/${projectSlug}`);
  await assertSameJson(`/api/locations/${locationSlug}`);
  assert.equal((await vercelFetch('/api/properties/does-not-exist')).status, 404);
  assert.equal((await vercelFetch('/api/projects/does-not-exist')).status, 404);
  assert.equal((await vercelFetch('/api/locations/does-not-exist')).status, 404);

  for (const p of ['/api/admin/overview', '/api/admin/properties', '/api/auth/login']) {
    assert.equal((await localFetch(p)).status, 404, `localhost ${p} must stay 404`);
    assert.equal((await vercelFetch(p)).status, 404, `vercel ${p} must stay 404`);
  }

  const invalidBody = JSON.stringify({ customer_name: 'A', consent: false });
  const badEnq = await vercelFetch('/api/enquiries', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: invalidBody,
  });
  assert.equal(badEnq.status, 400, 'Vercel must keep identical enquiry validation');

  const validEnqBody = JSON.stringify({
    customer_name: 'Vercel QA Buyer',
    phone: '9876543210',
    email: 'qa@example.com',
    message: 'Checking parity of enquiry form validation and submission.',
    source_page: '/contact',
    consent: true,
  });
  const localEnq = await localFetch('/api/enquiries', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: validEnqBody,
  });
  assert.equal(localEnq.status, 201);
  const vercelEnq = await vercelFetch('/api/enquiries', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: validEnqBody,
  });
  if (process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) {
    assert.equal(vercelEnq.status, 201, 'Supabase-backed Vercel enquiry should succeed');
    const body = await vercelEnq.json();
    assert.equal(body.status, 'New');
    assert.ok(body.id);
  } else {
    assert.equal(vercelEnq.status, 503, 'Without Supabase env, Vercel must report configuration required');
    assert.match((await vercelEnq.json()).error, /SUPABASE_URL/);
  }

  const validVisitBody = JSON.stringify({
    customer_name: 'Vercel QA Visitor',
    phone: '9876543210',
    preferred_date: '2027-02-10',
    preferred_time: '10:30 AM – 11:30 AM',
    visitors_count: 2,
    consent: true,
  });
  const vercelVisit = await vercelFetch('/api/site-visits', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: validVisitBody,
  });
  if (process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) {
    assert.equal(vercelVisit.status, 201);
    assert.equal((await vercelVisit.json()).status, 'Pending');
  } else {
    assert.equal(vercelVisit.status, 503);
  }

  const localSitemap = await (await localFetch('/sitemap.xml')).text();
  const vercelSitemap = await (await vercelFetch('/sitemap.xml')).text();
  assert.equal(
    vercelSitemap.replaceAll(VERCEL_ORIGIN, 'ORIGIN'),
    localSitemap.replaceAll(new URL(LOCAL).origin, 'ORIGIN').replaceAll('http://127.0.0.1:5173', 'ORIGIN'),
    'Sitemap paths must match localhost exactly'
  );
  const robots = await (await vercelFetch('/robots.txt')).text();
  assert.ok(robots.includes(`Sitemap: ${VERCEL_ORIGIN}/sitemap.xml`));
  assert.ok(!robots.includes('/admin'));

  console.log('VERCEL / LOCALHOST PARITY CHECKS PASSED');
}

run().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
