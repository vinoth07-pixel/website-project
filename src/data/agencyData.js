export const AGENCY_CONFIG = {
  name: 'VerveCraft',
  tagline: 'Digital Web Studio',
  email: 'hello@vervecraft.studio',
  phoneDisplay: '+91 98765 43210',
  phoneHref: 'tel:+919876543210',
  whatsappNumber: '919876543210',
  location: 'Indiranagar, Bengaluru • Serving Global Clients',
  hours: 'Mon – Sat, 9:30 AM – 7:30 PM IST',
  responseTime: 'Replies in under 15 mins on WhatsApp',
};

export const INDUSTRIES = [
  {
    id: 'coaching',
    number: '01',
    title: 'Coaching & Training Centres',
    subtitle: 'Competitive Exams, Skill Bootcamps & Mentorship Academies',
    websiteType: 'Coaching & Training Centre',
    description:
      'Turn curious students and parents into enrolled batches with high-converting course pages, topper result showcases, and instant demo-class booking.',
    image: null, // Uses bespoke interactive CoachingStudioVisual component
    metricLabel: 'Avg. Admission Lift',
    metricValue: '+185%',
    features: [
      'Batch & Course Explorer with Fee Clarity',
      'Topper Results & Student Rank Showcases',
      '1-Click Free Demo & WhatsApp Counseling',
    ],
    accentClass: 'from-indigo-600 to-violet-600',
    badgeClass: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  },
  {
    id: 'academics',
    number: '02',
    title: 'Academics & Educational Institutions',
    subtitle: 'Schools, Colleges, Universities & International Campuses',
    websiteType: 'Academic / Educational Institution',
    description:
      'Build institutional prestige and streamline admissions with structured academic portals, department directories, campus galleries, and parent-friendly navigation.',
    image: '/images/industry-academics.jpg',
    metricLabel: 'Online Applications',
    metricValue: '3.2×',
    features: [
      'Streamlined Admissions & Enquiry Portals',
      'Faculty Profiles, Curriculum & Notice Boards',
      'WCAG-Accessible & Multi-Device Speed',
    ],
    accentClass: 'from-sky-600 to-blue-700',
    badgeClass: 'bg-sky-50 text-sky-700 border-sky-200',
  },
  {
    id: 'realestate',
    number: '03',
    title: 'Real Estate & Property Businesses',
    subtitle: 'Developers, Luxury Brokerages & Commercial Realty',
    websiteType: 'Real Estate & Property Business',
    description:
      'Showcase architectural developments with editorial visuals, filterable property listings, floor-plan downloads, and instant WhatsApp site-visit scheduling.',
    image: '/images/industry-realestate.jpg',
    metricLabel: 'Qualified Site Visits',
    metricValue: '+240%',
    features: [
      'Smart Property Filter & Project Microsites',
      'Interactive Floor Plans & Brochure Downloads',
      'Direct WhatsApp & CRM Lead Capture',
    ],
    accentClass: 'from-amber-600 to-orange-600',
    badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
  },
];

export const SERVICES = [
  {
    id: 'custom-dev',
    title: 'Custom Website Development',
    description:
      'Tailor-made React and modern full-stack architectures engineered from scratch around your institute or property brand—never bloated cookie-cutter templates.',
    deliverables: ['Clean Modular Codebase', 'Fast Page Transitions', 'Custom Lead Workflows'],
    iconName: 'Code2',
  },
  {
    id: 'business-design',
    title: 'Business Website Design',
    description:
      'Behance-inspired editorial layouts, refined typography, and trust-building visual hierarchy crafted to position your organization as the market leader.',
    deliverables: ['Figma UI/UX Prototype', 'Brand-Matched Palette', 'Conversion Storytelling'],
    iconName: 'Palette',
  },
  {
    id: 'responsive-design',
    title: 'Responsive Web Design',
    description:
      'Pixel-accurate layouts across smartphones, tablets, and wide desktops—ensuring parents, students, and property buyers browse effortlessly on any screen.',
    deliverables: ['Mobile-First Grid', 'Touch-Friendly CTAs', 'Cross-Browser Tested'],
    iconName: 'Smartphone',
  },
  {
    id: 'landing-pages',
    title: 'Landing Page Development',
    description:
      'High-intent campaign pages built for Google & Meta Ads—ideal for new coaching batch launches, annual admissions drives, or luxury tower pre-launches.',
    deliverables: ['A/B Tested Hero Flow', 'WhatsApp & Form Hooks', 'Sub-Second Load Speed'],
    iconName: 'Rocket',
  },
  {
    id: 'maintenance',
    title: 'Website Maintenance',
    description:
      'Proactive security updates, uptime monitoring, speed tuning, and quick content updates for new batches, academic circulars, or sold-out inventory.',
    deliverables: ['24/7 Uptime Watch', 'Regular Cloud Backups', 'Priority Content Edits'],
    iconName: 'ShieldCheck',
  },
  {
    id: 'seo-friendly',
    title: 'SEO-Friendly Websites',
    description:
      'Semantic HTML, structured schema markup, optimized Core Web Vitals, and local search readiness so high-intent clients find you organically on Google.',
    deliverables: ['Technical SEO Audit', 'Schema & Meta Setup', '95+ Lighthouse Scores'],
    iconName: 'TrendingUp',
  },
];

export const PORTFOLIO_PROJECTS = [
  {
    id: 'apex-scholars',
    category: 'Coaching',
    badge: 'Coaching Centre Website',
    title: 'Apex Scholars Academy',
    client: 'Apex Scholars • JEE, NEET & Foundation Coaching',
    year: '2026',
    duration: '3 Weeks',
    image: '/images/portfolio-coaching.jpg',
    customVisual: null,
    summary:
      'A conversion-focused digital campus and batch enrollment platform that increased free demo class bookings by 190% in the first admission cycle.',
    challenge:
      'Apex Scholars relied on outdated PDF brochures and scattered social posts. Prospective students struggled to compare batches, verify past selections, or book counseling.',
    solution:
      'We crafted a vibrant, trust-first web experience featuring an interactive batch selector, verified rankers wall, scholarship test registration, and instant WhatsApp counselor routing.',
    metrics: [
      { label: 'Demo Bookings', value: '+190%' },
      { label: 'Mobile Speed', value: '99/100' },
      { label: 'Bounce Drop', value: '-42%' },
    ],
    deliverables: [
      'Custom React Web App',
      'Interactive Batch & Fee Matrix',
      'Topper Results Showcase',
      'WhatsApp Counseling Funnel',
    ],
    liveUrlPreview: 'apexscholars.edu.in',
    accent: 'indigo',
  },
  {
    id: 'oakridge-international',
    category: 'Academics',
    badge: 'Academic Institution Website',
    title: 'Oakridge International University',
    client: 'Oakridge Education Trust • K-12 & Higher Ed',
    year: '2026',
    duration: '4 Weeks',
    image: '/images/portfolio-academics.jpg',
    customVisual: null,
    summary:
      'An editorial, warm-ivory academic flagship portal uniting admissions workflows, faculty directories, and virtual campus storytelling across 6 departments.',
    challenge:
      'Parents and international applicants found the legacy university portal cluttered and impossible to navigate on mobile devices during peak admissions.',
    solution:
      'We redesigned the information architecture from the ground up with clear Undergraduate, Graduate, and Research pathways, accessible typography, and a 3-minute online enquiry flow.',
    metrics: [
      { label: 'Admissions Leads', value: '3.2×' },
      { label: 'Accessibility', value: 'WCAG AA' },
      { label: 'Avg. Session', value: '4m 18s' },
    ],
    deliverables: [
      'Multi-Campus Information Architecture',
      'Admissions & Scholarship Portal',
      'Department & Faculty Explorer',
      'Parent Circulars & Event Calendar',
    ],
    liveUrlPreview: 'oakridge.ac.in',
    accent: 'sky',
  },
  {
    id: 'aurelia-estates',
    category: 'Real Estate',
    badge: 'Real Estate Website',
    title: 'Aurelia Estates & Residences',
    client: 'Aurelia Group • Luxury Villas & Urban Towers',
    year: '2026',
    duration: '3.5 Weeks',
    image: '/images/industry-realestate.jpg',
    customVisual: 'realestate-mockup',
    summary:
      'A sleek architectural property showcase with interactive unit filtering, downloadable floor plans, and one-tap private site-visit scheduling via WhatsApp.',
    challenge:
      'High-net-worth buyers browsing paid campaigns dropped off on generic listing portals that failed to convey the architectural craftsmanship of Aurelia’s villas.',
    solution:
      'We engineered an editorial dark-and-stone digital gallery pairing full-bleed twilight photography with instant availability filters, EMI estimators, and VIP WhatsApp concierge booking.',
    metrics: [
      { label: 'Site Visits Booked', value: '+240%' },
      { label: 'Cost Per Lead', value: '-36%' },
      { label: 'Page Load', value: '0.8s' },
    ],
    deliverables: [
      'Bespoke Property Showcase UI',
      'Interactive Floor Plan & Amenity View',
      'RERA & Location Connectivity Map',
      'Instant WhatsApp Site-Visit Scheduler',
    ],
    liveUrlPreview: 'aureliaestates.com',
    accent: 'amber',
  },
];

export const WHY_CHOOSE_US = [
  {
    title: 'Modern and attractive designs',
    description:
      'Behance-caliber visual direction with clean whitespace, expressive typography, and purposeful micro-animations that instantly elevate brand trust.',
    iconName: 'Sparkles',
    tag: 'Design Craft',
  },
  {
    title: 'Mobile-friendly websites',
    description:
      'Over 78% of students, parents, and property buyers browse on mobile. Every layout is crafted mobile-first for effortless thumb navigation.',
    iconName: 'MonitorSmartphone',
    tag: '100% Responsive',
  },
  {
    title: 'Affordable pricing',
    description:
      'Transparent milestone-based packages tailored for growing coaching centres, institutions, and property developers—zero hidden agency retainers.',
    iconName: 'BadgeDollarSign',
    tag: 'Clear ROI',
  },
  {
    title: 'Fast delivery',
    description:
      'From discovery call to live launch in 2–4 weeks using our proven vertical component systems, so you never miss an admissions or launch window.',
    iconName: 'Zap',
    tag: '2–4 Week Launch',
  },
  {
    title: 'Professional support',
    description:
      'Direct Slack & WhatsApp access to the engineers and designers building your site, plus reliable post-launch care whenever you need updates.',
    iconName: 'Headphones',
    tag: 'Dedicated Team',
  },
  {
    title: 'Customized solutions',
    description:
      'Whether you need batch calendars, campus admission forms, or interactive property grids, every feature is tailored to how your business converts.',
    iconName: 'Sliders',
    tag: 'Built For You',
  },
];

export const TESTIMONIALS = [
  {
    id: 't1',
    name: 'Dr. Raghavendra Kulkarni',
    role: 'Founder & Academic Director',
    business: 'Summit Career Institute',
    businessType: 'Coaching Centre',
    initials: 'RK',
    avatarBg: 'bg-indigo-600',
    rating: 5,
    resultBadge: '+185% Batch Enquiries',
    quote:
      'Before VerveCraft redesigned our website, parents couldn’t easily find our batch timings or past NEET selections. Within 45 days of launch, our free demo registrations nearly tripled and our WhatsApp desk stays busy with serious enquiries.',
  },
  {
    id: 't2',
    name: 'Meenakshi Deshmukh',
    role: 'Principal & Trustee',
    business: 'St. Xavier’s Progressive Academy',
    businessType: 'Academic Institution',
    initials: 'MD',
    avatarBg: 'bg-sky-600',
    rating: 5,
    resultBadge: '3× Admissions Reach',
    quote:
      'They understood the dignity and clarity an educational institution needs online. Parents regularly compliment how easy it is to explore our curriculum, inspect campus facilities, and submit admission enquiries straight from their phones.',
  },
  {
    id: 't3',
    name: 'Vikramaditya Nair',
    role: 'Managing Partner',
    business: 'Crestline Luxury Realty',
    businessType: 'Real Estate Business',
    initials: 'VN',
    avatarBg: 'bg-amber-600',
    rating: 5,
    resultBadge: '2.4× Site Visits',
    quote:
      'Our previous site looked like every other property broker template. VerveCraft built us an architectural showcase that matches our ₹4 Cr+ villas. Buyers download floor plans and book private walkthroughs via WhatsApp every single day.',
  },
];

export const WEBSITE_TYPES = [
  'Coaching & Training Centre',
  'Academic / Educational Institution',
  'Real Estate & Property Business',
  'High-Converting Landing Page',
  'Website Redesign & Maintenance',
];
