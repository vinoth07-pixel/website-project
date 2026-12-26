// Centralized editable business configuration for INSYRAA.
// Unverified fields remain empty/null until verified details are configured in this file or the database.
// Public UI components never display raw "[PLACEHOLDER]" tokens to visitors.

export const business = {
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

export function hasConfiguredValue(val) {
  if (!val || typeof val !== 'string') return false;
  const trimmed = val.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('[') && trimmed.endsWith(']')) return false;
  return true;
}

export function buildConfiguredWhatsAppUrl(whatsappNumber, customMessage) {
  if (!hasConfiguredValue(whatsappNumber)) return null;
  const digits = whatsappNumber.replace(/\D/g, '');
  if (digits.length < 10) return null;
  const msg =
    customMessage ||
    'Hello, I would like to request information about INSYRAA architectural concepts and availability.';
  return `https://wa.me/${digits}?text=${encodeURIComponent(msg)}`;
}
