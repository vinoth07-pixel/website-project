import { AGENCY_CONFIG } from '../data/agencyData';

export function buildWhatsAppUrl(customMessage) {
  const defaultMsg =
    "Hi VerveCraft Studio! I'm interested in building a high-converting website for my business. Could we discuss my project?";
  const message = encodeURIComponent(customMessage || defaultMsg);
  return `https://wa.me/${AGENCY_CONFIG.whatsappNumber}?text=${message}`;
}

export function buildProjectEnquiryWhatsApp({
  name,
  businessName,
  email,
  phone,
  websiteType,
  requirements,
}) {
  const lines = [
    '*New Website Project Enquiry — VerveCraft Studio*',
    '',
    `*Name:* ${name || 'Not specified'}`,
    `*Business Name:* ${businessName || 'Not specified'}`,
    `*Website Type:* ${websiteType || 'Not specified'}`,
    `*Email:* ${email || 'Not specified'}`,
    `*Phone:* ${phone || 'Not specified'}`,
    `*Project Requirements:* ${requirements || 'Looking for a consultation'}`,
  ];
  return buildWhatsAppUrl(lines.join('\n'));
}
