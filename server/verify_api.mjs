import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { once } from 'node:events';

// Runs against an isolated temporary SQLite database so checks never pollute live data.
const PORT = Number(process.env.VERIFY_PORT || 3999);
const BASE = `http://127.0.0.1:${PORT}`;
const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'insyraa-verify-'));
const dbPath = path.join(tempDir, 'verify.db');

function waitForHealth(timeoutMs = 15_000) {
  const start = Date.now();
  return new Promise((resolve, reject) => {
    const tick = async () => {
      try {
        const res = await fetch(`${BASE}/api/health`);
        if (res.ok) return resolve();
      } catch {
        // server still starting
      }
      if (Date.now() - start > timeoutMs) {
        return reject(new Error('API server did not become ready in time.'));
      }
      setTimeout(tick, 150);
    };
    tick();
  });
}

async function run() {
  const server = spawn(process.execPath, ['server/index.mjs'], {
    cwd: process.cwd(),
    env: {
      ...process.env,
      API_PORT: String(PORT),
      DB_PATH: dbPath,
      VITE_SITE_URL: 'https://insyraa.example',
    },
    stdio: 'pipe',
  });

  let serverLogs = '';
  server.stdout.on('data', (d) => (serverLogs += d.toString()));
  server.stderr.on('data', (d) => (serverLogs += d.toString()));

  try {
    await waitForHealth();

    // 1. Health & Bootstrap
    const health = await fetch(`${BASE}/api/health`);
    assert.equal(health.status, 200);
    const boot = await (await fetch(`${BASE}/api/bootstrap`)).json();
    assert.ok(boot.projects.length >= 4);
    assert.ok(boot.properties.length >= 5);
    assert.ok(boot.locations.length >= 4);
    assert.equal(boot.testimonials.length, 0, 'Unverified testimonials must stay hidden');
    assert.ok(boot.business.whatsapp === '', 'Unverified WhatsApp must stay hidden');

    // 2. Admin panel & login endpoints removed
    for (const endpoint of [
      '/api/admin/overview',
      '/api/admin/properties',
      '/api/admin/projects',
      '/api/admin/settings',
      '/api/auth/login',
      '/api/auth/me',
      '/api/auth/logout',
    ]) {
      assert.equal((await fetch(`${BASE}${endpoint}`)).status, 404, `${endpoint} should not exist`);
    }

    // 3. SEO: absolute sitemap & robots URLs, no admin disallow
    const sitemap = await (await fetch(`${BASE}/sitemap.xml`)).text();
    assert.ok(sitemap.includes('<loc>https://insyraa.example/properties/'), 'Sitemap must use absolute URLs with dynamic listings');
    const robots = await (await fetch(`${BASE}/robots.txt`)).text();
    assert.ok(robots.includes('Sitemap: https://insyraa.example/sitemap.xml'));
    assert.ok(!robots.includes('/admin'), 'Robots should not reference removed admin panel');

    // 4. Property Search, Filter & Detail
    const villasRes = await (await fetch(`${BASE}/api/properties?category=Villas`)).json();
    assert.ok(villasRes.items.length >= 1);
    assert.ok(villasRes.items.every((p) => p.property_type === 'Villas'));
    const detailRes = await fetch(`${BASE}/api/properties/${villasRes.items[0].slug}`);
    assert.equal(detailRes.status, 200);
    assert.ok((await detailRes.json()).property.id);

    const projectsRes = await (await fetch(`${BASE}/api/projects`)).json();
    assert.ok(projectsRes.items.length >= 4);
    const locationRes = await fetch(`${BASE}/api/locations/${boot.locations[0].slug}`);
    assert.equal(locationRes.status, 200);

    // 5. Enquiry Validation (missing consent -> 400)
    const badEnq = await fetch(`${BASE}/api/enquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        customer_name: 'Test User',
        phone: '9876543210',
        message: 'Testing missing consent validation',
        consent: false,
      }),
    });
    assert.equal(badEnq.status, 400);

    // 6. Valid Enquiry -> 201
    const goodEnq = await fetch(`${BASE}/api/enquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        customer_name: 'QA Test Buyer',
        phone: '9876543210',
        email: 'qa@example.com',
        message: 'Requesting sample pricing and floor plan specifications.',
        source_page: '/properties',
        consent: true,
      }),
    });
    assert.equal(goodEnq.status, 201);
    assert.ok((await goodEnq.json()).id);

    // 7. Site Visit Request -> 201 Pending
    const visitRes = await fetch(`${BASE}/api/site-visits`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        customer_name: 'QA Visitor',
        phone: '9876543210',
        preferred_date: '2027-01-15',
        preferred_time: '10:30 AM – 11:30 AM',
        visitors_count: 2,
        consent: true,
      }),
    });
    assert.equal(visitRes.status, 201);
    assert.equal((await visitRes.json()).status, 'Pending');

    console.log('ALL PUBLIC API, FORM, SEO & REMOVAL CHECKS PASSED');
  } catch (err) {
    console.error(err);
    if (serverLogs) console.error('[Server output]\n' + serverLogs);
    process.exitCode = 1;
  } finally {
    if (server.exitCode === null) {
      server.kill('SIGTERM');
      await Promise.race([once(server, 'exit'), new Promise((r) => setTimeout(r, 3000))]);
    }
    // On Windows the SQLite handle is released only after the child process exits.
    for (const suffix of ['', '-wal', '-shm']) {
      try {
        fs.rmSync(dbPath + suffix, { force: true, maxRetries: 5, retryDelay: 100 });
      } catch {
        // temp dir cleanup is best-effort
      }
    }
    try {
      fs.rmSync(tempDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
    } catch {
      // temp dir cleanup is best-effort
    }
  }
}

run();
