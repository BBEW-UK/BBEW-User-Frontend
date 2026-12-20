/**
 * BB Electrical Wholesalers' public contact details, shared by every page that shows
 * them (coming soon, contact). Supplied by the owner on 19/12/2026.
 *
 * A null href means the address is not known yet: the element renders without a link.
 */

export const PHONE = {
  display: '0121 472 1095',
  href: 'tel:+441214721095',
};

/** In the designs' order. Tracking parameters from the share links are removed. */
export const SOCIAL_LINKS = [
  { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/bbewltd/' },
  { id: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/share/1Eh4cxYR7D/' },
  // No WhatsApp number or link yet (docs/open-questions.md #1).
  // { id: 'whatsapp', label: 'WhatsApp', href: null },
];

export const MAP = {
  /**
   * Google Maps embed centred on the shop. This is the owner's embed for "BB Electrical
   * Wholesalers Ltd" with its place block (!3m3…) removed, so Google draws no pin or
   * place card and the page's own BB pin marks the centre. The owner's original:
   * …!4f13.1!3m3!1m2!1s0x4870be81a2f695d5%3A0x46e44481c3eb9d29!2sBB%20Electrical%20Wholesalers%20Ltd!5e0…
   */
  embedSrc:
    'https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d2432.5644972664177!2d-1.9222063239376526!3d52.432688272037936!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1797667969532!5m2!1sen!2sin',
  /** The same place in Google Maps (its CID, 0x46e44481c3eb9d29, from the embed). */
  openHref: 'https://maps.google.com/?cid=5108283201473453353',
};
