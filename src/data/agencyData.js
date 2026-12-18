export const AGENCY_CONFIG = {
  name: 'VerveCraft',
  tagline: 'Education Web Studio',
  email: 'hello@vervecraft.studio',
  phoneDisplay: '+91 98765 43210',
  phoneHref: 'tel:+919876543210',
  whatsappNumber: '919876543210',
  location: 'Indiranagar, Bengaluru • Serving Institutions Worldwide',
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
];

export const SERVICES = [
  {
    id: 'custom-dev',
    title: 'Custom Website Development',
    description:
      'Tailor-made React and modern full-stack architectures engineered from scratch around your coaching institute or academic brand—never bloated cookie-cutter templates.',
    deliverables: ['Clean Modular Codebase', 'Fast Page Transitions', 'Custom Admission Workflows'],
    iconName: 'Code2',
  },
  {
    id: 'business-design',
    title: 'Business Website Design',
    description:
      'Behance-inspired editorial layouts, refined typography, and trust-building visual hierarchy crafted to position your institution as the academic leader.',
    deliverables: ['Figma UI/UX Prototype', 'Brand-Matched Palette', 'Parent & Student Storytelling'],
    iconName: 'Palette',
  },
  {
    id: 'responsive-design',
    title: 'Responsive Web Design',
    description:
      'Pixel-accurate layouts across smartphones, tablets, and wide desktops—ensuring parents and students browse courses, fees, and notices effortlessly on any screen.',
    deliverables: ['Mobile-First Grid', 'Touch-Friendly CTAs', 'Cross-Browser Tested'],
    iconName: 'Smartphone',
  },
  {
    id: 'landing-pages',
    title: 'Landing Page Development',
    description:
      'High-intent campaign pages built for Google & Meta Ads—ideal for new coaching batch launches, scholarship tests, and annual school or college admissions drives.',
    deliverables: ['A/B Tested Hero Flow', 'WhatsApp & Form Hooks', 'Sub-Second Load Speed'],
    iconName: 'Rocket',
  },
  {
    id: 'maintenance',
    title: 'Website Maintenance',
    description:
      'Proactive security updates, uptime monitoring, speed tuning, and quick content updates for new batch timetables, topper results, and academic circulars.',
    deliverables: ['24/7 Uptime Watch', 'Regular Cloud Backups', 'Priority Content Edits'],
    iconName: 'ShieldCheck',
  },
  {
    id: 'seo-friendly',
    title: 'SEO-Friendly Websites',
    description:
      'Semantic HTML, structured schema markup, optimized Core Web Vitals, and local search readiness so prospective students and parents find you organically on Google.',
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
    client: 'Oakridge Education Trust • Higher Ed & Research',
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
    id: 'brightbridge-academy',
    category: 'Academics',
    badge: 'School & Skill Campus Website',
    title: 'BrightBridge Global School',
    client: 'BrightBridge Educational Society • K-12 & STEM',
    year: '2026',
    duration: '3.5 Weeks',
    image: '/images/industry-academics.jpg',
    customVisual: 'academics-mockup',
    summary:
      'A sleek school and admissions portal featuring interactive grade-wise curriculum guides, campus tour scheduling, and instant WhatsApp parent counseling.',
    challenge:
      'Prospective parents relocating to the city struggled to understand CBSE/IB curriculum pathways, transport routes, and admission timelines on the old static website.',
    solution:
      'We built a calm, editorial campus showcase pairing sunlit architectural photography with grade-level explorers, transparent fee & scholarship FAQs, and 1-tap campus visit booking.',
    metrics: [
      { label: 'Campus Visits', value: '+215%' },
      { label: 'Enquiry Drop-off', value: '-38%' },
      { label: 'Page Load', value: '0.8s' },
    ],
    deliverables: [
      'Bespoke School Showcase UI',
      'Interactive Curriculum & Grade Explorer',
      'Admissions Timeline & Prospectus Hub',
      'Instant WhatsApp Campus Tour Booking',
    ],
    liveUrlPreview: 'brightbridgeschool.edu.in',
    accent: 'sky',
  },
];

export const WHY_CHOOSE_US = [
  {
    title: 'Modern and attractive designs',
    description:
      'Behance-caliber visual direction with clean whitespace, expressive typography, and purposeful micro-animations that instantly elevate institutional trust.',
    iconName: 'Sparkles',
    tag: 'Design Craft',
  },
  {
    title: 'Mobile-friendly websites',
    description:
      'Over 78% of students and parents browse on mobile. Every layout is crafted mobile-first for effortless thumb navigation across batches and admissions.',
    iconName: 'MonitorSmartphone',
    tag: '100% Responsive',
  },
  {
    title: 'Affordable pricing',
    description:
      'Transparent milestone-based packages tailored for growing coaching centres, schools, and colleges—zero hidden agency retainers.',
    iconName: 'BadgeDollarSign',
    tag: 'Clear ROI',
  },
  {
    title: 'Fast delivery',
    description:
      'From discovery call to live launch in 2–4 weeks using our proven education component systems, so you never miss an admissions or batch window.',
    iconName: 'Zap',
    tag: '2–4 Week Launch',
  },
  {
    title: 'Professional support',
    description:
      'Direct Slack & WhatsApp access to the engineers and designers building your site, plus reliable post-launch care whenever batches or circulars update.',
    iconName: 'Headphones',
    tag: 'Dedicated Team',
  },
  {
    title: 'Customized solutions',
    description:
      'Whether you need batch calendars, topper walls, campus admission forms, or faculty directories, every feature is tailored to how your institution grows.',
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
    name: 'Sandeep Malhotra',
    role: 'Director & Lead Mentor',
    business: 'Beacon IAS & Skill Academy',
    businessType: 'Coaching Centre',
    initials: 'SM',
    avatarBg: 'bg-emerald-600',
    rating: 5,
    resultBadge: '2.4× Demo Bookings',
    quote:
      'Our previous coaching site looked like a generic template. VerveCraft built us an authoritative platform showcasing our faculty mentors, mock test series, and student ranks. Aspirants now book counseling slots via WhatsApp every single day.',
  },
];

export const WEBSITE_TYPES = [
  'Coaching & Training Centre',
  'Academic / Educational Institution',
  'School / College Admissions Portal',
  'Course Launch Landing Page',
  'Website Redesign & Maintenance',
];
