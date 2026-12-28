import { PHONE } from '@/lib/site';

/**
 * Copy for the coming soon page, exactly as the design gives it
 * (docs/bbew-coming-soon.html). Contact details come from src/lib/site.js.
 */

export const HEADER = {
  logoLabel: 'BB Electrical Wholesalers home',
  call: `Call us: ${PHONE.display}`,
  contact: 'Contact us',
};

export const HERO = {
  eyebrow: 'Birmingham’s own electrical wholesalers',
  title: 'The trade counter, coming online.',
  lead: 'We’re building a more useful way to browse electrical, lighting, security and fire supplies, keep the details together and stay connected with the team who know the trade.',
  updates: 'Get launch updates',
  call: 'Call the trade counter',
  trustCount: 200,
  trustLabel: 'trade companies trust BBEW',
  trustNote: 'Local knowledge. Trade supply.',
};

export const SIGN_UP = {
  kicker: 'A better way to get the right things for the job.',
  title: ['Coming', 'soon.'],
  note: 'The new BBEW website is taking shape. Leave your email and we’ll let you know when it’s ready.',
  heading: 'Get launch updates',
  emailLabel: 'Your work email address',
  emailPlaceholder: 'name@company.co.uk',
  submit: 'Request launch updates',
  consent: 'Yes, email me BBEW launch updates. I can unsubscribe at any time. See our',
  privacyLink: 'privacy note',
  foot: 'Only launch and website updates. No countdown, no noise.',
  help: 'Need help before launch?',
  helpCall: `Call ${PHONE.display}`,
};

export const BENEFITS = {
  eyebrow: 'Built around the way you work',
  title: 'Less searching. More getting on with it.',
  intro:
    'The new online experience starts with the job in front of you, not a maze of menus. Here’s what we’re shaping it around.',
  cards: [
    {
      title: 'Find the right range',
      text: 'Browse electrical, lighting, security and fire products in a clearer, more organised way.',
      link: 'Ask the team about a product',
      href: '/contact#enquiry',
    },
    {
      title: 'Build a job list',
      text: 'Keep the parts for the job together as you browse, so the small things are less likely to be missed.',
      link: 'Get launch updates',
      href: '#launch-updates',
    },
    {
      title: 'Talk it through',
      text: 'Need a second pair of eyes? The BBEW team is still here to help identify a part or check what goes with it.',
      link: 'Speak to BBEW',
      href: PHONE.href,
    },
  ],
};

export const PROCESS = {
  eyebrow: 'A launch taking shape',
  title: 'From the counter to the screen.',
  intro:
    'We’re working on a straightforward online experience that puts the job list first, with the product range alongside it. Sign up and we’ll let you know when there’s something new to see.',
  label: 'Website launch status: rebuild in progress',
  stages: [
    { title: 'Plan the experience', text: 'Make the essentials easier to find', state: 'Shaping' },
    { title: 'Build the website', text: 'The new online counter is in progress', state: 'In progress', active: true },
    { title: 'Check the details', text: 'Make sure the experience works clearly', state: 'Next' },
    { title: 'Open the doors', text: 'We’ll share the launch update', state: 'To come' },
  ],
  note: 'No launch date is being advertised until it is confirmed.',
};

export const FINAL_CTA = {
  title: 'Be ready when the new site opens.',
  text: 'Get a simple update from BBEW when the online counter is ready.',
  action: 'Get launch updates',
};

export const FOOTER = {
  name: 'BB Electrical Wholesalers',
  tagline: 'ELECTRICAL · LIGHTING · SECURITY & FIRE',
  contact: 'Contact & find us',
  privacy: 'Privacy',
  copyright: 'BB Electrical Wholesalers Ltd. All rights reserved.',
};

/**
 * The privacy note behind "privacy note" and "Privacy". The design's wording describes
 * its own email-draft demo; this is the same note for the real sign-up, which keeps the
 * address only to send launch updates (open question #4: approved wording still needed).
 */
export const PRIVACY = {
  eyebrow: 'Privacy note',
  title: 'A clear note on your details.',
  paragraphs: [
    'Use this page to request BBEW launch updates or contact the team. If you sign up, we use your email address only to send you launch and website updates, and you can unsubscribe at any time.',
    'BBEW will publish its full privacy notice when the new website launches.',
  ],
  close: 'Close',
  closeLabel: 'Close privacy note',
};

/** Supplier logos in the trust strip, the design's three first. Sizes are the files'. */
export const BRANDS = [
  { id: 'saxby', name: 'Saxby Lighting', src: '/images/brands/saxby-lighting.png', width: 116, height: 40 },
  { id: 'milwaukee', name: 'Milwaukee', src: '/images/brands/milwaukee-logo.png', width: 214, height: 95 },
  { id: 'aico', name: 'Aico', src: '/images/brands/aico.png', width: 83, height: 32 },
  { id: 'shelly', name: 'Shelly', src: '/images/brands/shelly.svg', width: 88, height: 24 },
  { id: 'wago', name: 'WAGO', src: '/images/brands/wago.svg', width: 147, height: 54 },
];
