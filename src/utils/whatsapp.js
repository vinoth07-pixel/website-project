import { SITE_CONFIG } from '../config/siteConfig';

export function buildWhatsAppUrl(customMessage, phoneOverride) {
  const targetPhone = (phoneOverride || SITE_CONFIG.whatsappNumber).replace(/\D/g, '');
  const defaultMsg =
    'Hello INSYRAA Concierge, I would like to learn more about your sample architectural developments.';
  const message = encodeURIComponent(customMessage || defaultMsg);
  return `https://wa.me/${targetPhone}?text=${message}`;
}

export function buildPropertyEnquiryWhatsApp({
  name,
  email,
  phone,
  propertyInterest,
  enquiryType,
  message,
}) {
  const lines = [
    `*INSYRAA Property Enquiry*`,
    '',
    `*Name:* ${name}`,
    `*Email:* ${email}`,
    `*Phone:* ${phone}`,
    `*Development / Interest:* ${propertyInterest}`,
    `*Enquiry Type:* ${enquiryType}`,
    `*Notes:* ${message}`,
  ];
  return buildWhatsAppUrl(lines.join('\n'));
}

export function buildSiteVisitWhatsApp({
  name,
  phone,
  propertyTitle,
  preferredDate,
  preferredSlot,
  visitMode,
}) {
  const lines = [
    `*INSYRAA Private Site Visit Request*`,
    '',
    `*Visitor Name:* ${name}`,
    `*Phone:* ${phone}`,
    `*Property:* ${propertyTitle}`,
    `*Preferred Date:* ${preferredDate}`,
    `*Preferred Slot:* ${preferredSlot}`,
    `*Visit Mode:* ${visitMode}`,
  ];
  return buildWhatsAppUrl(lines.join('\n'));
}
