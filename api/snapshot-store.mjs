// Read-only parity fallback using the exact public dataset exported from localhost SQLite.
// Form submissions require Supabase credentials (see VERCEL_SETUP.md).
import fs from 'node:fs';

const snapshot = JSON.parse(
  fs.readFileSync(new URL('./data/snapshot.json', import.meta.url), 'utf8')
);

function notConfigured() {
  const err = new Error(
    'Form submissions are not configured on this deployment. Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in Vercel, then run npm run migrate:supabase.'
  );
  err.status = 503;
  return err;
}

export const snapshotStore = {
  isConfigured: () => false,

  async getBootstrap() {
    const { business, locations, projects, properties, testimonials } = snapshot;
    return { business, locations, projects, properties, testimonials };
  },

  async getProperties() {
    return snapshot.properties;
  },

  async getProjects() {
    return snapshot.projects;
  },

  async getSitemapSlugs() {
    return snapshot.sitemap;
  },

  async createEnquiry() {
    throw notConfigured();
  },

  async createSiteVisit() {
    throw notConfigured();
  },
};
