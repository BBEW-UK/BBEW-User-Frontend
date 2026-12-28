/**
 * BB Electrical Wholesalers' public contact details, shared by every page that shows
 * them (coming soon, contact). Phone, social links and map supplied by the owner on
 * 19/12/2026.
 *
 * A null href means the address is not known yet: the element renders without a link.
 */

export const PHONE = {
  display: '0121 472 1095',
  href: 'tel:+441214721095',
};

/** From the coming soon and contact designs (docs/bbew-coming-soon.html, bbew-contact.html). */
export const EMAIL = {
  display: 'sales@bbew.co.uk',
  href: 'mailto:sales@bbew.co.uk',
};

export const ADDRESS = {
  company: 'BB Electrical Wholesalers Ltd',
  lines: ['2–14 Ribblesdale Road', 'Stirchley, Birmingham B30 2YP'],
  /** One line, for the contact card's footer. */
  inline: '2–14 Ribblesdale Road, Stirchley, Birmingham B30 2YP',
};

/** In the designs' order. Tracking parameters from the share links are removed. */
export const SOCIAL_LINKS = [
  { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/bbewltd/' },
  { id: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/share/1Eh4cxYR7D/' },
  // No WhatsApp number or link yet (docs/open-questions.md #1).
  // { id: 'whatsapp', label: 'WhatsApp', href: null },
];

export const MAP = {
  /** The shop's pin on its Google listing. */
  centre: { lat: 52.4326883, lng: -1.9196314 },
  zoom: 16,
  /** The listing in Google Maps (BB Electrical Wholesalers Ltd's CID). */
  openHref: 'https://maps.google.com/?cid=5108283201473453353',
  /** The same listing as Google's keyless embed, used when there is no Maps API key. */
  embedSrc: 'https://maps.google.com/maps?cid=5108283201473453353&z=16&hl=en-GB&output=embed',
};
