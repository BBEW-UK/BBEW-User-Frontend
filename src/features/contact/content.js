/**
 * Copy for the contact page, exactly as the design gives it (docs/bbew-contact.html).
 * Contact details come from src/lib/site.js.
 */

export const HEADER = {
  logoLabel: 'BB Electrical Wholesalers home',
  home: 'Home',
  callKicker: 'Need a hand?',
  call: 'Call',
};

/** The form's anchor: /contact#enquiry opens the page with the cursor in the name field. */
export const ENQUIRY_ANCHOR = 'enquiry';

export const MAP_COPY = {
  chipTitle: 'BB Electrical Wholesalers',
  chipPlace: 'STIRCHLEY · BIRMINGHAM',
  open: 'Open in Maps',
  recentre: 'Recentre map',
  zoomIn: 'Zoom in',
  zoomOut: 'Zoom out',
  mapLabel: 'Map of BB Electrical Wholesalers, Stirchley, Birmingham. Drag to move it.',
  marker: 'BB Electrical Wholesalers: show the address',
};

export const INTRO = {
  eyebrow: 'The BBEW team is here to help',
  title: 'Let’s get it',
  titleMark: 'sorted.',
  copy: 'Need a price, a product or a hand with an order? Tell us what you’re working on. We’ll help you find the next step.',
  promise: 'No long forms. No need to know every part number.',
};

/**
 * The three starting points. `type` is what the enquiry stores (src/lib/enquiry.js);
 * `hint` and `placeholder` replace the defaults once the option is chosen.
 */
export const INTENTS = [
  {
    type: 'Quote request',
    title: 'Get a quote',
    text: 'Price up a job or list',
    hint: 'For a quicker quote, add the product, quantity or part number if you know it.',
    placeholder:
      'What are you looking to price? Add products, quantities or a part number if you have them. A rough list is fine.',
  },
  {
    type: 'Product or order help',
    title: 'Product or order',
    text: 'Find, check or track',
    hint: 'A product name, part number or order reference can help — share it if you have it.',
    placeholder: 'Tell us the product or order you need help with. Add a part number or reference if it’s handy.',
  },
  {
    type: 'General enquiry',
    title: 'Something else',
    text: 'Ask us anything',
    hint: 'Tell us what’s happening in your own words. We’ll point you in the right direction.',
    placeholder: 'Tell us what you need help with and we’ll work out the best next step.',
  },
];

export const FORM = {
  legend: 'What do you need help with?',
  hint: 'Choose a starting point — we’ll take it from there.',
  name: 'Your name',
  optional: '· optional',
  namePlaceholder: 'Name',
  email: 'Email',
  emailPlaceholder: 'name@company.co.uk',
  phone: 'Phone',
  phonePlaceholder: '0121 000 0000',
  contactHint: 'Fill in at least one, whichever suits you best.',
  message: 'A few details',
  messagePlaceholder:
    'Tell us what you need. Product names, quantities or part numbers are helpful if you have them — but don’t worry if you don’t.',
  messageHint: 'A sentence or two is plenty. We’ll ask if we need anything else.',
  send: 'Send to the BBEW team',
  sending: 'Sending…',
  note: 'Your message goes straight to our team. No account needed.',
};

export const CALL_CARD = {
  kicker: 'Prefer a conversation?',
  live: 'Direct line',
  title: 'Talk it through.',
  text: 'Sometimes it’s quicker to speak to a real person. Call the trade counter and tell us what you need.',
  action: 'Call the team',
  emailPrefix: 'Or email',
  foot: 'Local trade support in Stirchley',
};

export const FOOTER = {
  company: 'BB Electrical Wholesalers Ltd',
  email: 'Email',
  call: 'Call',
};
