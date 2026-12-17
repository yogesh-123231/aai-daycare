/**
 * Helpers that build phone and WhatsApp links.
 * Used in: Footer and home sections.
 */
export const telLink = (phone) => `tel:+91${phone.replace(/\s/g, "")}`;

export const whatsappLink = (number, message) =>
  `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
