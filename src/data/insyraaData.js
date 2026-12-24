export const PROPERTY_CATEGORIES = [
  'All',
  'Villas',
  'Residences',
  'Penthouses',
  'Commercial',
];

export const PROJECT_STATUSES = ['Ongoing', 'Completed', 'Upcoming'];

// Clearly identified sample property data for architectural showcase purposes.
export const PROPERTIES = [
  {
    id: 'insyraa-solstice-villas',
    code: 'SAMPLE-01',
    title: 'Insyraa Solstice Villas',
    subtitle: 'Private Courtyard Residences',
    category: 'Villas',
    status: 'Completed',
    location: 'South Ridge Enclave (Sample Location)',
    areaRange: '4,200 – 5,400 sq. ft.',
    configuration: '4 & 5 Bedroom Villas',
    indicativePrice: 'Sample Concept • Price on Request',
    possessionNote: 'Sample Completed Showcase',
    image: '/images/insyraa-villa.jpg',
    gallery: ['/images/insyraa-villa.jpg', '/images/insyraa-penthouse.jpg'],
    shortDescription:
      'Cantilevered architectural concrete, warm cedar soffits, and private reflecting pools framed around quiet natural light.',
    overview:
      'Insyraa Solstice Villas is a sample low-density residential concept designed to balance monolithic stone geometry with warm timber interiors and seamless indoor-outdoor courtyards.',
    architecturalHighlights: [
      'Double-height living pavilions opening onto private reflecting water courts',
      'Passive solar shading via deep cantilevered architectural overhangs',
      'Natural travertine stone cladding paired with acoustic floor-to-ceiling glazing',
      'Rainwater harvesting terrace and landscaped native olive & cedar gardens',
    ],
    specifications: [
      { label: 'Typology', value: 'Detached Courtyard Villas' },
      { label: 'Sample Plot Area', value: '4,200 – 5,400 sq. ft.' },
      { label: 'Structure', value: 'Reinforced Architectural Concrete' },
      { label: 'Facade Palette', value: 'Exposed Travertine & Cedar Timber' },
      { label: 'Glazing', value: 'Low-E Double Insulated Glass' },
      { label: 'Listing Status', value: 'Sample Completed Development' },
    ],
    amenities: [
      'Private Reflecting Pool Court',
      'Landscaped Perimeter Walkways',
      'EV-Ready Covered Parking',
      '24/7 Perimeter Security Architecture',
    ],
  },
  {
    id: 'insyraa-veranda-towers',
    code: 'SAMPLE-02',
    title: 'Insyraa Veranda Towers',
    subtitle: 'Biophilic Sky-Garden Apartments',
    category: 'Residences',
    status: 'Ongoing',
    location: 'East Park Corridor (Sample Location)',
    areaRange: '2,450 – 3,600 sq. ft.',
    configuration: '3 & 4 Bedroom Residences',
    indicativePrice: 'Sample Concept • Price on Request',
    possessionNote: 'Sample Ongoing Phase',
    image: '/images/insyraa-residences.jpg',
    gallery: ['/images/insyraa-residences.jpg', '/images/insyraa-penthouse.jpg'],
    shortDescription:
      'Limestone high-rise residences wrapped in staggered vertical sky-gardens and serene podium water courts.',
    overview:
      'Insyraa Veranda Towers demonstrates vertical residential architecture where every floor enjoys deep wraparound planted terraces, cross-ventilation, and tranquil podium gardens.',
    architecturalHighlights: [
      'Staggered limestone balconies integrated with multi-level vertical sky-gardens',
      'Vehicle-free landscaped podium courtyard with shaded pergolas and water features',
      'Corner-oriented floor plates maximizing daylight on three sides',
      'Acoustic privacy walls and dedicated service core separation',
    ],
    specifications: [
      { label: 'Typology', value: 'High-Rise Sky-Garden Residences' },
      { label: 'Sample Floor Plate', value: '2,450 – 3,600 sq. ft.' },
      { label: 'Envelope', value: 'Natural Limestone & Anodized Bronze' },
      { label: 'Landscape', value: 'Multi-Level Podium & Sky Terraces' },
      { label: 'Circulation', value: 'Private Lift Lobby Per Residence' },
      { label: 'Listing Status', value: 'Sample Ongoing Construction' },
    ],
    amenities: [
      'Podium Reflecting Courtyard',
      'Private Residents Library Lounge',
      'Wellness Pavilion & Lap Pool',
      'Solar-Assisted Common Systems',
    ],
  },
  {
    id: 'insyraa-aurelia-penthouse',
    code: 'SAMPLE-03',
    title: 'Insyraa Sky Atelier',
    subtitle: 'Double-Height Penthouse Collection',
    category: 'Penthouses',
    status: 'Upcoming',
    location: 'Central Botanical District (Sample Location)',
    areaRange: '5,800 – 6,900 sq. ft.',
    configuration: 'Duplex Sky Penthouses',
    indicativePrice: 'Sample Concept • Preview Only',
    possessionNote: 'Sample Upcoming Concept',
    image: '/images/insyraa-penthouse.jpg',
    gallery: ['/images/insyraa-penthouse.jpg', '/images/insyraa-residences.jpg'],
    shortDescription:
      'Double-height travertine salons framed by expansive skyline glazing overlooking manicured botanical canopies.',
    overview:
      'Insyraa Sky Atelier is an upcoming sample penthouse study centered on gallery-scale proportions, monolithic travertine hearths, and panoramic canopy views.',
    architecturalHighlights: [
      '6.2-meter double-height great room with uninterrupted skyline glazing',
      'Book-matched honed travertine fireplace wall and bespoke timber millwork',
      'Private wraparound sunset terrace overlooking botanical treetops',
      'Acoustic floor isolation and concealed architectural linear lighting',
    ],
    specifications: [
      { label: 'Typology', value: 'Duplex Penthouse Suites' },
      { label: 'Sample Area', value: '5,800 – 6,900 sq. ft.' },
      { label: 'Ceiling Height', value: 'Double-Height Salon (Sample 6.2m)' },
      { label: 'Interior Stone', value: 'Honed Roman Travertine' },
      { label: 'Climate Control', value: 'Zoned Radiant & Concealed VRF' },
      { label: 'Listing Status', value: 'Sample Upcoming Release' },
    ],
    amenities: [
      'Private Elevator Vestibule',
      'Rooftop Stargazing Terrace',
      'Climate-Controlled Wine & Art Gallery',
      'Dedicated Concierge Reception',
    ],
  },
  {
    id: 'insyraa-meridian-plaza',
    code: 'SAMPLE-04',
    title: 'Insyraa Meridian Plaza',
    subtitle: 'Grade-A Corporate & Architectural Hub',
    category: 'Commercial',
    status: 'Ongoing',
    location: 'North Business District (Sample Location)',
    areaRange: '12,000 – 45,000 sq. ft. Floor Plates',
    configuration: 'Flexible Corporate Suites',
    indicativePrice: 'Sample Concept • Lease / Ownership Inquiry',
    possessionNote: 'Sample Ongoing Commercial',
    image: '/images/insyraa-commercial.jpg',
    gallery: ['/images/insyraa-commercial.jpg', '/images/insyraa-villa.jpg'],
    shortDescription:
      'A sleek glass-and-timber commercial landmark featuring a double-height travertine lobby and landscaped reflecting plaza.',
    overview:
      'Insyraa Meridian Plaza is a sample Grade-A commercial development designed for modern enterprises seeking architectural presence, daylight-filled floor plates, and serene arrival plazas.',
    architecturalHighlights: [
      'Vertical warm timber louvers moderating solar glare across the curtain wall',
      'Double-height stone reception lobby opening onto a reflecting plaza',
      'Column-free structural spans for adaptable enterprise workplace layouts',
      'High-efficiency MEP backbone with greywater recycling',
    ],
    specifications: [
      { label: 'Typology', value: 'Grade-A Commercial Tower' },
      { label: 'Sample Floor Plate', value: 'Up to 45,000 sq. ft.' },
      { label: 'Facade System', value: 'Unitized Glazing & Timber Louvers' },
      { label: 'Lobby', value: 'Double-Height Travertine Atrium' },
      { label: 'Efficiency', value: 'Column-Free Structural Grid' },
      { label: 'Listing Status', value: 'Sample Ongoing Development' },
    ],
    amenities: [
      'Landscaped Plaza & Water Court',
      'Executive Auditorium & Board Suites',
      'Multi-Level Automated Parking',
      '24/7 Facility Command Center',
    ],
  },
];

export const DEVELOPMENT_SERVICES = [
  {
    number: '01',
    title: 'Architectural Masterplanning',
    description:
      'Site orientation, solar study, circulation flow, and low-density spatial planning that honor natural light and surrounding topography.',
    scope: 'Feasibility • Site Massing • Urban Integration',
    iconName: 'Compass',
  },
  {
    number: '02',
    title: 'Residential & Villa Development',
    description:
      'Bespoke residential towers and private courtyard villas engineered with enduring concrete structures, natural stone, and acoustic serenity.',
    scope: 'Villas • Sky-Garden Residences • Penthouses',
    iconName: 'Home',
  },
  {
    number: '03',
    title: 'Commercial Landmarks',
    description:
      'Column-free Grade-A offices and mixed-use plazas designed for operational efficiency, welcoming lobbies, and iconic street presence.',
    scope: 'Corporate Towers • Retail Plazas • Atriums',
    iconName: 'Building2',
  },
  {
    number: '04',
    title: 'Interior Architecture & Craft',
    description:
      'Cohesive interior detailing pairing honed travertine, natural timber joinery, and concealed architectural lighting for timeless warmth.',
    scope: 'Material Curation • Millwork • Lighting Design',
    iconName: 'Layers',
  },
  {
    number: '05',
    title: 'Structural & MEP Engineering',
    description:
      'Precision structural engineering, thermal envelope glazing, and silent climate systems built for long-term structural durability.',
    scope: 'Seismic Design • Acoustic Glazing • Smart MEP',
    iconName: 'ShieldCheck',
  },
  {
    number: '06',
    title: 'Sustainable Building Systems',
    description:
      'Passive shading overhangs, rainwater harvesting, native drought-tolerant landscaping, and solar-ready infrastructure across every site.',
    scope: 'Passive Cooling • Water Stewardship • Solar Ready',
    iconName: 'Leaf',
  },
];

export const WHY_INSYRAA = [
  {
    title: 'Architectural Precision',
    description:
      'Every proportion, sightline, and structural cantilever is resolved thoughtfully before groundbreaking—balancing sculptural beauty with daily livability.',
  },
  {
    title: 'Honest Materiality',
    description:
      'We build with materials that age gracefully: natural travertine, architectural concrete, seasoned timber, and thermally insulated glazing.',
  },
  {
    title: 'Light & Spatial Calm',
    description:
      'Double-height volumes, deep verandas, and cross-ventilated floor plates invite daylight deep inside while sheltering interiors from heat and noise.',
  },
  {
    title: 'Transparent Sample Documentation',
    description:
      'Clear floor-plate breakdowns, stage-wise construction milestones, and straightforward specification sheets with zero hidden clauses.',
  },
  {
    title: 'Climate-Conscious Engineering',
    description:
      'Passive overhangs, planted sky-gardens, and water-retaining courtyard landscapes reduce energy load naturally.',
  },
  {
    title: 'Dedicated Concierge Guidance',
    description:
      'From private architectural walkthroughs to bespoke floor-plan consultations, our team guides every inquiry personally.',
  },
];

export const GALLERY_ITEMS = [
  {
    id: 'g1',
    title: 'Twilight Villa Courtyard',
    category: 'Villas • Exterior Architecture',
    caption: 'Cantilevered concrete & cedar soffits over a tranquil reflecting pool.',
    image: '/images/insyraa-villa.jpg',
    span: 'lg:col-span-7',
  },
  {
    id: 'g2',
    title: 'Travertine Sky Salon',
    category: 'Penthouses • Interior Architecture',
    caption: 'Double-height glazing overlooking green urban canopies.',
    image: '/images/insyraa-penthouse.jpg',
    span: 'lg:col-span-5',
  },
  {
    id: 'g3',
    title: 'Meridian Commercial Atrium',
    category: 'Commercial • Twilight Facade',
    caption: 'Vertical timber louvers and warm stone lobby arrival plaza.',
    image: '/images/insyraa-commercial.jpg',
    span: 'lg:col-span-5',
  },
  {
    id: 'g4',
    title: 'Veranda Sky-Gardens',
    category: 'Residences • Golden Hour',
    caption: 'Limestone residential towers framed by landscaped podium courts.',
    image: '/images/insyraa-residences.jpg',
    span: 'lg:col-span-7',
  },
];

export const ENQUIRY_TYPES = [
  'Private Residence / Villa Enquiry',
  'Penthouse Preview',
  'Commercial Leasing / Purchase',
  'Architectural Consultation',
  'Schedule a Site Visit',
];

export const VISIT_TIME_SLOTS = [
  '10:30 AM – 11:30 AM',
  '12:30 PM – 1:30 PM',
  '3:30 PM – 4:30 PM',
  '5:00 PM – 6:00 PM (Golden Hour)',
];
