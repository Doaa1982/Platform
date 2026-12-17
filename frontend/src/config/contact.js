/* =========================================================================
   Public contact details shown on the homepage (footer and the floating
   WhatsApp button).

   Set at build time, like the GA4 id, so a number or address can change
   without a code change and nothing half-filled ever ships: a detail that
   isn't configured simply isn't shown.

     VITE_CONTACT_WHATSAPP  international number, digits only (e.g. 2010XXXXXXXX)
     VITE_CONTACT_EMAIL     e.g. hello@teachtandem.com
   ========================================================================= */

const digits = (value) => String(value ?? "").replace(/\D/g, "");
const email = String(import.meta.env.VITE_CONTACT_EMAIL ?? "").trim();
const whatsapp = digits(import.meta.env.VITE_CONTACT_WHATSAPP);

export const CONTACT = {
  /** wa.me link, or "" when no number is configured. */
  whatsappUrl: whatsapp.length >= 8 ? `https://wa.me/${whatsapp}` : "",
  /** mailto link, or "" when no address is configured. */
  emailUrl: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? `mailto:${email}` : "",
  facebookUrl: "https://www.facebook.com/teachtandem",
};
