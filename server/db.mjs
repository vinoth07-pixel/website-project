import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { DatabaseSync } from 'node:sqlite';

const DATA_DIR = path.resolve(process.cwd(), 'server', 'data');
fs.mkdirSync(DATA_DIR, { recursive: true });

const DB_PATH = process.env.DB_PATH
  ? path.resolve(process.env.DB_PATH)
  : path.join(DATA_DIR, 'insyraa.db');
export const db = new DatabaseSync(DB_PATH);

db.exec('PRAGMA foreign_keys = ON;');
db.exec('PRAGMA journal_mode = WAL;');

export function initSchema() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS profiles (
      id TEXT PRIMARY KEY,
      full_name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      phone TEXT,
      role TEXT NOT NULL DEFAULT 'viewer' CHECK (role IN ('admin', 'editor', 'sales', 'viewer')),
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS locations (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      slug TEXT NOT NULL UNIQUE,
      city TEXT NOT NULL,
      state TEXT NOT NULL,
      country TEXT NOT NULL DEFAULT 'India',
      latitude REAL,
      longitude REAL,
      is_approximate INTEGER NOT NULL DEFAULT 1,
      description TEXT,
      verified INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS projects (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      slug TEXT NOT NULL UNIQUE,
      project_type TEXT NOT NULL,
      description TEXT NOT NULL,
      location TEXT NOT NULL,
      location_id TEXT REFERENCES locations(id) ON DELETE SET NULL,
      latitude REAL,
      longitude REAL,
      project_status TEXT NOT NULL CHECK (project_status IN ('Completed', 'Under Construction', 'Upcoming', 'Proposed')),
      start_date TEXT,
      expected_completion TEXT,
      rera_id TEXT,
      rera_authority TEXT,
      rera_url TEXT,
      hero_image TEXT,
      brochure_url TEXT,
      amenities_json TEXT NOT NULL DEFAULT '[]',
      highlights_json TEXT NOT NULL DEFAULT '[]',
      faqs_json TEXT NOT NULL DEFAULT '[]',
      is_sample INTEGER NOT NULL DEFAULT 1,
      featured INTEGER NOT NULL DEFAULT 0,
      verified INTEGER NOT NULL DEFAULT 0,
      published INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS properties (
      id TEXT PRIMARY KEY,
      project_id TEXT REFERENCES projects(id) ON DELETE SET NULL,
      title TEXT NOT NULL,
      slug TEXT NOT NULL UNIQUE,
      property_type TEXT NOT NULL,
      description TEXT NOT NULL,
      price REAL,
      price_mode TEXT NOT NULL DEFAULT 'price_on_request' CHECK (price_mode IN ('fixed', 'starting', 'price_on_request')),
      price_notes TEXT,
      bhk INTEGER,
      bedrooms INTEGER,
      bathrooms INTEGER,
      built_up_area REAL,
      carpet_area REAL,
      plot_area REAL,
      area_unit TEXT NOT NULL DEFAULT 'sq. ft.',
      floor INTEGER,
      total_floors INTEGER,
      parking TEXT,
      facing TEXT,
      furnishing_status TEXT,
      possession_status TEXT NOT NULL,
      availability_status TEXT NOT NULL DEFAULT 'Available' CHECK (availability_status IN ('Available', 'Reserved', 'Sold', 'Under Construction', 'Ready to Move', 'Upcoming', 'Proposed')),
      location TEXT NOT NULL,
      location_id TEXT REFERENCES locations(id) ON DELETE SET NULL,
      latitude REAL,
      longitude REAL,
      is_sample INTEGER NOT NULL DEFAULT 1,
      featured INTEGER NOT NULL DEFAULT 0,
      verified INTEGER NOT NULL DEFAULT 0,
      published INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS property_images (
      id TEXT PRIMARY KEY,
      property_id TEXT NOT NULL REFERENCES properties(id) ON DELETE CASCADE,
      image_url TEXT NOT NULL,
      alt_text TEXT NOT NULL,
      caption TEXT,
      is_rendering INTEGER NOT NULL DEFAULT 1,
      credit TEXT,
      license TEXT,
      sort_order INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS property_documents (
      id TEXT PRIMARY KEY,
      project_id TEXT REFERENCES projects(id) ON DELETE CASCADE,
      property_id TEXT REFERENCES properties(id) ON DELETE CASCADE,
      document_name TEXT NOT NULL,
      document_url TEXT NOT NULL,
      document_type TEXT NOT NULL CHECK (document_type IN ('floor_plan', 'site_plan', 'brochure', 'specification', 'approval')),
      public_access INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS project_units (
      id TEXT PRIMARY KEY,
      project_id TEXT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
      unit_number TEXT NOT NULL,
      unit_type TEXT NOT NULL,
      floor INTEGER,
      area REAL NOT NULL,
      area_unit TEXT NOT NULL DEFAULT 'sq. ft.',
      price REAL,
      status TEXT NOT NULL DEFAULT 'Available' CHECK (status IN ('Available', 'Reserved', 'Sold')),
      reserved_until TEXT,
      UNIQUE (project_id, unit_number)
    );

    CREATE TABLE IF NOT EXISTS enquiries (
      id TEXT PRIMARY KEY,
      customer_name TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT,
      project_id TEXT REFERENCES projects(id) ON DELETE SET NULL,
      property_id TEXT REFERENCES properties(id) ON DELETE SET NULL,
      budget TEXT,
      message TEXT NOT NULL,
      source_page TEXT NOT NULL DEFAULT '/',
      preferred_contact TEXT DEFAULT 'Phone / WhatsApp',
      status TEXT NOT NULL DEFAULT 'New',
      consent INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS site_visits (
      id TEXT PRIMARY KEY,
      customer_name TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT,
      project_id TEXT REFERENCES projects(id) ON DELETE SET NULL,
      property_id TEXT REFERENCES properties(id) ON DELETE SET NULL,
      preferred_date TEXT NOT NULL,
      preferred_time TEXT NOT NULL,
      visitors_count INTEGER DEFAULT 1,
      visit_mode TEXT NOT NULL DEFAULT 'In-Person Walkthrough',
      status TEXT NOT NULL DEFAULT 'Pending' CHECK (status IN ('Pending', 'Confirmed', 'Rescheduled', 'Completed', 'Cancelled')),
      notes TEXT,
      consent INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS leads (
      id TEXT PRIMARY KEY,
      enquiry_id TEXT NOT NULL REFERENCES enquiries(id) ON DELETE CASCADE,
      assigned_to TEXT REFERENCES profiles(id) ON DELETE SET NULL,
      lead_status TEXT NOT NULL DEFAULT 'New' CHECK (lead_status IN ('New', 'Contact pending', 'Contacted', 'Qualified', 'Site visit scheduled', 'Site visit completed', 'Negotiation', 'Converted', 'Closed', 'Not interested')),
      priority TEXT NOT NULL DEFAULT 'Normal' CHECK (priority IN ('Low', 'Normal', 'High')),
      next_follow_up TEXT,
      internal_notes TEXT,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS testimonials (
      id TEXT PRIMARY KEY,
      customer_name TEXT NOT NULL,
      quote TEXT NOT NULL,
      project_id TEXT REFERENCES projects(id) ON DELETE SET NULL,
      consent_confirmed INTEGER NOT NULL DEFAULT 0,
      verified INTEGER NOT NULL DEFAULT 0,
      published INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS business_settings (
      id TEXT PRIMARY KEY,
      setting_key TEXT NOT NULL UNIQUE,
      setting_value TEXT NOT NULL,
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS audit_logs (
      id TEXT PRIMARY KEY,
      actor_id TEXT,
      action TEXT NOT NULL,
      entity_type TEXT NOT NULL,
      entity_id TEXT,
      payload TEXT,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `);
}

export function seedDatabase() {
  // Seed default business settings if absent (keep unverified details empty/configurable)
  const existingSetting = db
    .prepare(`SELECT id FROM business_settings WHERE setting_key = 'business_profile'`)
    .get();

  if (!existingSetting) {
    const defaultBusiness = {
      name: 'INSYRAA',
      legalName: '',
      tagline: 'Building Dreams. Creating Landmarks.',
      description:
        'Architectural real estate and property development studio crafting residential sanctuaries and contemporary commercial spaces.',
      foundedYear: null,
      founder: '',
      phone: '',
      whatsapp: '',
      email: '',
      address: '',
      city: '',
      state: '',
      country: 'India',
      website: '',
      instagram: '',
      facebook: '',
      linkedin: '',
      currency: 'INR',
      currencySymbol: '₹',
      announcement: {
        enabled: false,
        text: '',
        link: '/projects',
        expiresAt: '',
      },
      features: {
        propertySearch: true,
        projectCatalogue: true,
        siteVisitBooking: true,
        whatsappEnquiries: true,
        propertyComparison: true,
        downloadableBrochures: true,
        emiCalculator: true,
        customerAccounts: false,
        onlineBooking: false,
        onlinePayments: false,
        interactiveMaps: false,
      },
    };
    db.prepare(
      `INSERT INTO business_settings (id, setting_key, setting_value) VALUES (?, 'business_profile', ?)`
    ).run(crypto.randomUUID(), JSON.stringify(defaultBusiness));
  }

  // Seed sample locations, projects, properties, units ONLY when database has no projects yet
  const projCount = db.prepare('SELECT COUNT(*) as count FROM projects').get().count;
  if (projCount > 0) return;

  const locSouthId = crypto.randomUUID();
  const locEastId = crypto.randomUUID();
  const locCentralId = crypto.randomUUID();
  const locNorthId = crypto.randomUUID();

  const insertLoc = db.prepare(`
    INSERT INTO locations (id, name, slug, city, state, country, latitude, longitude, is_approximate, description, verified)
    VALUES (?, ?, ?, ?, ?, 'India', NULL, NULL, 1, ?, 0)
  `);

  insertLoc.run(
    locSouthId,
    'South Ridge Enclave (Sample Region)',
    'south-ridge-enclave',
    'Sample City',
    'Sample State',
    'Illustrative low-density residential corridor designed around tree-lined avenues and landscaped open courts.'
  );
  insertLoc.run(
    locEastId,
    'East Park Corridor (Sample Region)',
    'east-park-corridor',
    'Sample City',
    'Sample State',
    'Illustrative urban residential belt suited for high-rise sky-garden apartments and podium communities.'
  );
  insertLoc.run(
    locCentralId,
    'Central Botanical District (Sample Region)',
    'central-botanical-district',
    'Sample City',
    'Sample State',
    'Illustrative green-view district conceptualized for double-height penthouse living.'
  );
  insertLoc.run(
    locNorthId,
    'North Business District (Sample Region)',
    'north-business-district',
    'Sample City',
    'Sample State',
    'Illustrative commercial transit corridor suitable for Grade-A corporate plazas.'
  );

  const p1 = crypto.randomUUID();
  const p2 = crypto.randomUUID();
  const p3 = crypto.randomUUID();
  const p4 = crypto.randomUUID();

  const insertProject = db.prepare(`
    INSERT INTO projects (
      id, name, slug, project_type, description, location, location_id,
      project_status, expected_completion, rera_id, rera_authority, hero_image,
      amenities_json, highlights_json, faqs_json, is_sample, featured, verified, published
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, NULL, NULL, ?, ?, ?, ?, 1, ?, 0, 1)
  `);

  insertProject.run(
    p1,
    'Insyraa Solstice Villas',
    'insyraa-solstice-villas',
    'Villas',
    'Sample architectural concept featuring low-density courtyard villas with cantilevered concrete slabs, warm cedar soffits, and private water courts.',
    'South Ridge Enclave (Sample Region)',
    locSouthId,
    'Proposed',
    'Illustrative Concept',
    '/images/insyraa-villa.jpg',
    JSON.stringify(['Private Reflecting Water Court', 'Landscaped Perimeter Walkways', 'EV-Ready Covered Parking']),
    JSON.stringify([
      'Architectural rendering — proposed concept design for demonstration.',
      'Deep cantilevered overhangs engineered for passive solar shading.',
      'Double-height living pavilion with acoustic low-E glazing.',
    ]),
    JSON.stringify([
      {
        q: 'Is this a completed property or a sample architectural concept?',
        a: 'Insyraa Solstice Villas is an illustrative architectural concept presented to demonstrate spatial planning and specification layout.',
      },
    ]),
    1
  );

  insertProject.run(
    p2,
    'Insyraa Veranda Towers',
    'insyraa-veranda-towers',
    'Apartments',
    'Sample high-rise residential concept showcasing limestone facades, staggered vertical sky-gardens, and vehicle-free landscaped podium courts.',
    'East Park Corridor (Sample Region)',
    locEastId,
    'Upcoming',
    'Illustrative Concept',
    '/images/insyraa-residences.jpg',
    JSON.stringify(['Podium Reflecting Courtyard', 'Residents Reading Lounge', 'Multi-Level Sky Terraces']),
    JSON.stringify([
      'Architectural rendering — proposed concept design for demonstration.',
      'Corner-oriented apartments planned for three-sided daylight and cross-ventilation.',
      'Private lift lobby planning with separated service circulation.',
    ]),
    JSON.stringify([]),
    1
  );

  insertProject.run(
    p3,
    'Insyraa Sky Atelier',
    'insyraa-sky-atelier',
    'Apartments',
    'Sample double-height penthouse collection designed around honed travertine walls, minimal joinery, and panoramic botanical canopy views.',
    'Central Botanical District (Sample Region)',
    locCentralId,
    'Proposed',
    'Illustrative Concept',
    '/images/insyraa-penthouse.jpg',
    JSON.stringify(['Private Elevator Vestibule', 'Sunset Canopy Terrace', 'Concealed VRF Climate Planning']),
    JSON.stringify([
      'Architectural rendering — proposed interior concept design.',
      '6.2-meter double-height salon proportion (illustrative specification).',
      'Book-matched natural travertine focal hearth wall.',
    ]),
    JSON.stringify([]),
    1
  );

  insertProject.run(
    p4,
    'Insyraa Meridian Plaza',
    'insyraa-meridian-plaza',
    'Commercial',
    'Sample Grade-A commercial landmark concept pairing unitized glass curtain walls with warm timber louvers and a double-height travertine reception atrium.',
    'North Business District (Sample Region)',
    locNorthId,
    'Under Construction',
    'Illustrative Concept',
    '/images/insyraa-commercial.jpg',
    JSON.stringify(['Landscaped Arrival Plaza', 'Double-Height Stone Lobby', 'Column-Free Floor Plates']),
    JSON.stringify([
      'Architectural rendering — illustrative commercial development concept.',
      'Vertical timber solar louvers moderating afternoon glare.',
      'Adaptable structural grid suitable for enterprise floor plates.',
    ]),
    JSON.stringify([]),
    1
  );

  // Sample Properties linked to projects
  const prop1 = crypto.randomUUID();
  const prop2 = crypto.randomUUID();
  const prop3 = crypto.randomUUID();
  const prop4 = crypto.randomUUID();
  const prop5 = crypto.randomUUID();

  const insertProp = db.prepare(`
    INSERT INTO properties (
      id, project_id, title, slug, property_type, description,
      price, price_mode, price_notes, bhk, bedrooms, bathrooms,
      built_up_area, carpet_area, plot_area, area_unit, floor, total_floors,
      parking, facing, furnishing_status, possession_status, availability_status,
      location, location_id, is_sample, featured, verified, published
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'sq. ft.', ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?, 0, 1)
  `);

  insertProp.run(
    prop1, p1,
    'Solstice Courtyard Villa — Type A (Sample)',
    'solstice-courtyard-villa-type-a',
    'Villas',
    'Sample 4-bedroom detached courtyard villa concept featuring cantilevered concrete overhangs, cedar soffits, and a private reflecting pool court.',
    null, 'price_on_request', 'Sample concept listing. Taxes, registration, and statutory charges are additional when applicable.',
    4, 4, 5, 4200, 3450, 5000, null, 2,
    '2 Covered EV Bays', null, 'Unfurnished (Architectural Shell & Finishes)',
    'Proposed Concept', 'Proposed',
    'South Ridge Enclave (Sample Region)', locSouthId, 1
  );

  insertProp.run(
    prop2, p2,
    'Veranda Sky-Garden Residence — 3 BHK (Sample)',
    'veranda-sky-garden-3bhk',
    'Apartments',
    'Sample 3-bedroom apartment concept with wraparound planted balcony terrace, cross-ventilated living dining spine, and podium courtyard views.',
    null, 'price_on_request', 'Sample concept listing. Contact studio for verified availability and applicable statutory charges.',
    3, 3, 3, 2450, 1980, null, 8, 22,
    '2 Covered Bays', null, 'Unfurnished',
    'Upcoming Concept', 'Upcoming',
    'East Park Corridor (Sample Region)', locEastId, 1
  );

  insertProp.run(
    prop3, p2,
    'Veranda Corner Residence — 4 BHK (Sample)',
    'veranda-corner-residence-4bhk',
    'Apartments',
    'Sample 4-bedroom corner sky-garden apartment concept offering three-sided daylight exposure and private lift lobby access.',
    null, 'price_on_request', 'Sample concept listing. Pricing and statutory exclusions provided upon formal inquiry.',
    4, 4, 4, 3600, 2920, null, 14, 22,
    '3 Covered Bays', null, 'Unfurnished',
    'Upcoming Concept', 'Upcoming',
    'East Park Corridor (Sample Region)', locEastId, 1
  );

  insertProp.run(
    prop4, p3,
    'Sky Atelier Duplex Penthouse (Sample)',
    'sky-atelier-duplex-penthouse',
    'Apartments',
    'Sample double-height duplex penthouse concept framed by honed travertine hearth walls and panoramic treetop glazing.',
    null, 'price_on_request', 'Sample architectural preview. Final pricing subject to approved schedule.',
    4, 4, 5, 5800, 4750, null, 21, 22,
    '3 Private Bays', null, 'Interior Concept Package',
    'Proposed Concept', 'Proposed',
    'Central Botanical District (Sample Region)', locCentralId, 1
  );

  insertProp.run(
    prop5, p4,
    'Meridian Plaza Corporate Floor Plate (Sample)',
    'meridian-plaza-corporate-plate',
    'Commercial',
    'Sample Grade-A column-free corporate office floor plate with warm timber louver facade shading and double-height lobby access.',
    null, 'price_on_request', 'Sample commercial concept. Lease or purchase terms subject to approved documentation.',
    null, null, null, 18500, 15200, null, 6, 18,
    'Dedicated Basement Allocation', null, 'Warm Shell',
    'Under Construction (Sample)', 'Under Construction',
    'North Business District (Sample Region)', locNorthId, 1
  );

  // Images for each sample property (explicitly marked is_rendering = 1)
  const insertImg = db.prepare(`
    INSERT INTO property_images (id, property_id, image_url, alt_text, caption, is_rendering, sort_order)
    VALUES (?, ?, ?, ?, ?, 1, ?)
  `);

  insertImg.run(crypto.randomUUID(), prop1, '/images/insyraa-villa.jpg', 'Solstice Courtyard Villa architectural rendering', 'Architectural Rendering (Sample Concept) — Cantilevered twilight facade and reflecting court.', 0);
  insertImg.run(crypto.randomUUID(), prop1, '/images/insyraa-penthouse.jpg', 'Solstice Villa interior travertine pavilion concept', 'Architectural Rendering (Sample Concept) — Double-height travertine living pavilion.', 1);

  insertImg.run(crypto.randomUUID(), prop2, '/images/insyraa-residences.jpg', 'Veranda Sky-Garden Towers architectural rendering', 'Architectural Rendering (Sample Concept) — Limestone towers with staggered vertical sky-gardens.', 0);
  insertImg.run(crypto.randomUUID(), prop2, '/images/insyraa-penthouse.jpg', 'Veranda Residence interior daylight concept', 'Architectural Rendering (Sample Concept) — Natural stone and daylight living area.', 1);

  insertImg.run(crypto.randomUUID(), prop3, '/images/insyraa-residences.jpg', 'Veranda Corner 4 BHK tower rendering', 'Architectural Rendering (Sample Concept) — Podium courtyard and sky terrace elevation.', 0);
  insertImg.run(crypto.randomUUID(), prop4, '/images/insyraa-penthouse.jpg', 'Sky Atelier double-height penthouse rendering', 'Architectural Rendering (Sample Concept) — Double-height travertine salon overlooking canopy.', 0);
  insertImg.run(crypto.randomUUID(), prop4, '/images/insyraa-residences.jpg', 'Sky Atelier tower exterior concept', 'Architectural Rendering (Sample Concept) — Upper-level penthouse crown.', 1);
  insertImg.run(crypto.randomUUID(), prop5, '/images/insyraa-commercial.jpg', 'Meridian Plaza corporate tower architectural rendering', 'Architectural Rendering (Sample Concept) — Glass and timber louver facade at twilight.', 0);

  // Sample Units for Project Inventory demonstration
  const insertUnit = db.prepare(`
    INSERT INTO project_units (id, project_id, unit_number, unit_type, floor, area, price, status)
    VALUES (?, ?, ?, ?, ?, ?, NULL, ?)
  `);
  insertUnit.run(crypto.randomUUID(), p1, 'SV-01 (Sample)', '4 BHK Courtyard Villa', 1, 4200, 'Available');
  insertUnit.run(crypto.randomUUID(), p1, 'SV-02 (Sample)', '5 BHK Corner Villa', 1, 5400, 'Reserved');
  insertUnit.run(crypto.randomUUID(), p2, 'VT-801 (Sample)', '3 BHK Sky Residence', 8, 2450, 'Available');
  insertUnit.run(crypto.randomUUID(), p2, 'VT-1402 (Sample)', '4 BHK Corner Residence', 14, 3600, 'Available');
  insertUnit.run(crypto.randomUUID(), p4, 'MP-601 (Sample)', 'Full Corporate Floor', 6, 18500, 'Available');
}

initSchema();
seedDatabase();
