/**
 * Single source of truth for Achyu's contact details.
 * Change them here and the nav, footer, forms and WhatsApp button all follow.
 */
export const CONTACT = {
  address: "Ranthambore Road, Sawai Madhopur, Rajasthan",
  addressShort: "Ranthambore Road",
  phoneDisplay: "+91 78772 53805",
  phoneTel: "+917877253805",
  email: "kasanasawariya@gmail.com",
  whatsappUrl: "https://wa.me/917877253805",
} as const;

export function whatsappLink(text?: string) {
  return text
    ? `${CONTACT.whatsappUrl}?text=${encodeURIComponent(text)}`
    : CONTACT.whatsappUrl;
}
