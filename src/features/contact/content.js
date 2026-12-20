/**
 * Copy for the contact page, as the draft gives it (docs/Coming_Soon_Draft_1.pdf,
 * page 3). Contact details come from src/lib/site.js.
 */

export const COPY = {
  home: 'HOME',
  openInMaps: 'Open in Maps',
  title: 'Place an order or make an enquiry',
  lead: 'Our online shop is on its way. In the meantime, send us your order or question and our team will get back to you.',
  send: 'Send Enquiry',
  sending: 'Sending…',
  speakTitle: 'Prefer to speak to us?',
  callTeam: 'Call Our Team',
};

/**
 * The form's fields in the draft's order. `half` fields share a row from sm. Every
 * field is required except the business name, which the draft marks "(Optional)".
 */
export const FIELDS = [
  { name: 'firstName', label: 'First Name', placeholder: 'Enter your first name', autoComplete: 'given-name', half: true },
  { name: 'lastName', label: 'Last Name', placeholder: 'Enter your last name', autoComplete: 'family-name', half: true },
  { name: 'businessName', label: 'Business Name (Optional)', placeholder: 'Enter your business name', autoComplete: 'organization', optional: true },
  { name: 'phone', label: 'Phone Number', placeholder: 'Enter your phone number', autoComplete: 'tel', type: 'tel', half: true },
  { name: 'email', label: 'Email Address', placeholder: 'Enter your email address', autoComplete: 'email', type: 'email', half: true },
  { name: 'requestType', label: 'Request Type', kind: 'select' },
  {
    name: 'message',
    label: 'Message',
    placeholder: 'Tell us what you need. Include product names, quantities or part numbers for orders.',
    kind: 'textarea',
  },
];

export { REQUEST_TYPES } from '@/lib/enquiry';
