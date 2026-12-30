/**
 * Deterministic mock data for all BBEW storefront screens (content, guest lookup,
 * customer account 021–077, trade portal 078–100).
 *
 * Rules:
 * - Fixed ISO dates only (no Date.now() / new Date()).
 * - Money values are decimal strings (never numbers used for arithmetic).
 * - Order, payment and fulfilment statuses stay separate.
 * - Account type, account status and trade application status stay separate.
 * - British English, UK postcodes, VAT-labelled figures.
 */

export const BRANDS = [
  {
    slug: 'field-and-wire',
    name: 'Field & Wire',
    tagline: 'Cable, conduit, fixings and glands built for UK site work.',
    description:
      'Field & Wire supplies everyday wiring accessories, PVC conduit fittings, brass locknuts and heavy-duty cable clips stocked across our trade counter.',
    categories: ['Electrical', 'Cable & flex', 'Fixings', 'Conduit'],
    origin: 'United Kingdom',
    productCount: 4,
    featured: true,
    productIds: ['three-core-flex', 'brass-locknut', 'round-cable-clips', 'conduit-bend'],
  },
  {
    slug: 'asterby',
    name: 'Asterby',
    tagline: 'Commercial LED floodlights and decorative filament lamps.',
    description:
      'Asterby lighting covers high-output outdoor floodlights with adjustable brackets alongside clear glass LED filament lamps for domestic and hospitality fit-outs.',
    categories: ['Lighting', 'Outdoor lighting', 'Lamps & bulbs'],
    origin: 'United Kingdom',
    productCount: 2,
    featured: true,
    productIds: ['led-floodlight', 'filament-bulb'],
  },
  {
    slug: 'clearstead',
    name: 'Clearstead',
    tagline: 'Domestic fire detection and turret CCTV cameras.',
    description:
      'Clearstead provides straightforward smoke detection and compact white turret CCTV housings suited to residential upgrades and small commercial sites.',
    categories: ['Security & fire', 'Fire detection', 'CCTV'],
    origin: 'United Kingdom',
    productCount: 2,
    featured: true,
    productIds: ['smoke-alarm', 'turret-camera'],
  },
  {
    slug: 'merewell',
    name: 'Merewell',
    tagline: 'Quiet axial ventilation for kitchens, bathrooms and utility rooms.',
    description:
      'Merewell manufactures low-profile wall-mounted axial extractor fans in 100 mm, 125 mm and 150 mm duct diameters for fast first- and second-fix installs.',
    categories: ['Electrical', 'Ventilation'],
    origin: 'United Kingdom',
    productCount: 1,
    featured: false,
    productIds: ['extractor-fan'],
  },
];

export const COLLECTIONS = {
  featured: {
    slug: 'featured',
    title: 'Featured Electrical Collection',
    subtitle: 'Reliable everyday stock chosen by our trade counter team for UK installations.',
    badge: 'Featured',
    productIds: ['extractor-fan', 'three-core-flex', 'led-floodlight', 'smoke-alarm', 'turret-camera'],
  },
  'first-fix-essentials': {
    slug: 'first-fix-essentials',
    title: 'First Fix Essentials',
    subtitle: 'Cable, conduit bends, locknuts and nail-in clips ready for rapid site collection.',
    badge: 'First Fix',
    productIds: ['three-core-flex', 'brass-locknut', 'round-cable-clips', 'conduit-bend'],
  },
  lighting: {
    slug: 'lighting',
    title: 'Lighting & Floodlights',
    subtitle: 'Outdoor security floodlights and warm or cool white LED filament lamps.',
    badge: 'Lighting',
    productIds: ['led-floodlight', 'filament-bulb'],
  },
  'security-fire': {
    slug: 'security-fire',
    title: 'Security & Fire Safety',
    subtitle: 'Round smoke alarms and turret cameras for domestic and light commercial jobs.',
    badge: 'Safety',
    productIds: ['smoke-alarm', 'turret-camera'],
  },
};

export const HELP_CATEGORIES = [
  {
    slug: 'ordering',
    title: 'Ordering & Quick Order',
    description: 'Using SKU lists, bulk ordering, saved baskets and trade quotes.',
    articleCount: 3,
  },
  {
    slug: 'pricing-vat',
    title: 'Pricing & VAT',
    description: 'How Incl. VAT and Excl. VAT display, trade tiers and invoices work.',
    articleCount: 2,
  },
  {
    slug: 'delivery-collection',
    title: 'Delivery & Counter Collection',
    description: 'Birmingham counter pickup, UK mainland couriers and site drops.',
    articleCount: 2,
  },
  {
    slug: 'returns-warranty',
    title: 'Returns & Warranties',
    description: 'Starting a return, uploading evidence and credit note timelines.',
    articleCount: 2,
  },
];

export const HELP_ARTICLES = [
  {
    slug: 'vat-and-pricing',
    category: 'pricing-vat',
    title: 'How VAT & customer-tier pricing works on BBEW',
    summary: 'Switch between Excl. VAT and Incl. VAT prices across the storefront and understand how trade pricing applies.',
    updatedAt: '2026-12-10T09:00:00Z',
    readTime: '4 min read',
    sections: [
      {
        heading: 'Switching between Excl. VAT and Incl. VAT',
        body: 'Use the VAT switch in the top header on any page. Your preference is saved on this device and updates every product card, specification panel, quick order preview and basket line immediately.',
      },
      {
        heading: 'How VAT is calculated',
        body: 'Prices in our catalogue are stored exclusive of UK VAT (20%). The storefront always displays figures returned by the pricing service and never estimates totals inside the browser.',
      },
      {
        heading: 'Approved Trade pricing',
        body: 'Once your business account is approved, eligible trade discounts and quantity pricing tiers apply automatically whenever you select your business purchasing context.',
      },
    ],
  },
  {
    slug: 'quick-order-guide',
    category: 'ordering',
    title: 'Pasting SKU lists into Quick Order',
    summary: 'Speed up repeat purchasing by pasting product codes and quantities directly from spreadsheets or job notes.',
    updatedAt: '2026-12-08T11:30:00Z',
    readTime: '3 min read',
    sections: [
      {
        heading: 'Accepted formats',
        body: 'Enter one product code and quantity per line, such as FLX-10 3, flx10 x3, or LKN-16, 20. Matching ignores letter casing, spaces and hyphens.',
      },
      {
        heading: 'Review before adding',
        body: 'Each row is validated live so you can verify matched product names, variants and line prices before adding everything to your basket in one click.',
      },
    ],
  },
  {
    slug: 'counter-collection',
    category: 'delivery-collection',
    title: 'Preparing for trade counter collection',
    summary: 'Save a job list, bring your part numbers or a photo, and collect directly from our Birmingham counter.',
    updatedAt: '2026-12-05T15:00:00Z',
    readTime: '2 min read',
    sections: [
      {
        heading: 'What to bring',
        body: 'Bring your order reference, saved job list or rough measurements. If you are matching an existing fitting, a clear photo of the rating label helps our counter team find the exact replacement.',
      },
      {
        heading: 'Opening times',
        body: 'Our trade counter serves retail and trade customers Monday to Saturday. Call ahead for large cable cuts or palletised orders.',
      },
    ],
  },
  {
    slug: 'starting-a-return',
    category: 'returns-warranty',
    title: 'How to submit a return or report a faulty item',
    summary: 'Select your order, attach photos if damaged, and track inspection and refund status in your account.',
    updatedAt: '2026-12-01T10:15:00Z',
    readTime: '3 min read',
    sections: [
      {
        heading: 'Submitting your request',
        body: 'Open Returns & Refunds in your account area, pick the delivered order and affected line items, choose the return reason and upload supporting photos.',
      },
      {
        heading: 'Refunds and credit notes',
        body: 'Approved returns are refunded to the original payment method or issued as a credit note on eligible trade accounts. Every stage appears on the refund timeline.',
      },
    ],
  },
];

export const FAQS = [
  {
    id: 'faq-1',
    category: 'ordering',
    question: 'Do I need an account to browse or build a job list?',
    answer: 'No. Anyone can browse products, switch VAT display, compare items, use Quick Order and save or print a job list from the basket without signing in.',
  },
  {
    id: 'faq-2',
    category: 'pricing-vat',
    question: 'Why does the site show both Excl. VAT and Incl. VAT prices?',
    answer: 'Trade contractors generally budget Excl. VAT while domestic customers compare Incl. VAT totals. Both figures are labelled explicitly so there is never any ambiguity.',
  },
  {
    id: 'faq-3',
    category: 'delivery-collection',
    question: 'Do you deliver across the UK mainland?',
    answer: 'Yes. Standard parcel delivery and palletised site drops operate across the UK mainland, alongside direct collection from our Birmingham trade counter.',
  },
  {
    id: 'faq-4',
    category: 'ordering',
    question: 'What if I cannot find a specific part code online?',
    answer: 'Use the “Can’t find a part?” field in the basket to add a free-text description for our counter team, or submit an enquiry through our Contact page.',
  },
  {
    id: 'faq-5',
    category: 'returns-warranty',
    question: 'How long do I have to return unused stock?',
    answer: 'Unused, resalable stock in original packaging can normally be requested for return within 30 days of delivery. Cut-to-length cable is non-returnable unless faulty.',
  },
  {
    id: 'faq-6',
    category: 'pricing-vat',
    question: 'How do I apply for a Trade account?',
    answer: 'Complete the 6-step Trade application at /trade/apply with your company registration details and supporting proof of trade. Our team reviews applications promptly.',
  },
];

export const BLOG_POSTS = [
  {
    slug: 'specifying-rcbos-and-surge-protection',
    category: 'Technical Guides',
    title: 'Specifying Type A RCBOs and surge protection under BS 7671',
    excerpt: 'Practical notes on consumer unit layouts, SPD coordination and keeping test documentation clear on UK domestic rewires.',
    author: 'BBEW Counter Team',
    publishedAt: '2026-12-12T08:00:00Z',
    readTime: '6 min read',
    body: [
      'Amendment updates to BS 7671 place a sharper focus on earth-fault protection where DC components may be present from modern appliances, LED drivers and EV chargers.',
      'Before ordering boards, list circuit ratings, cable sizes, incoming earthing arrangement and whether the property needs integrated surge protection. Bringing the schedule to the counter lets our team double-check compatibility in minutes.',
      'Always keep manufacturer datasheets and installation certificates attached to your handover pack. As we expand product downloads across the catalogue, datasheets and certificates will be linked directly from each product page.',
    ],
  },
  {
    slug: 'choosing-outdoor-led-floodlights',
    category: 'Product Advice',
    title: 'Choosing outdoor LED floodlights by mounting height and beam',
    excerpt: 'Quick rules of thumb for comparing 10 W, 20 W, 30 W and 50 W brackets for driveways, yards and loading bays.',
    author: 'BBEW Lighting Desk',
    publishedAt: '2026-12-04T09:30:00Z',
    readTime: '4 min read',
    body: [
      'Picking wattage alone can leave glare around side passages or dim corners across commercial yards. Match mounting height, beam spread and housing finish to the space first.',
      'When replacing an older halogen fitting, photograph the existing wall mount and cable entry position. Adjustable-bracket LED models like the Asterby FLD range simplify retrofit alignment.',
      'Seal outdoor cable entries cleanly using matching glands, locknuts and suitable external-grade cable clips to maintain long-term weather resistance.',
    ],
  },
  {
    slug: 'faster-first-fix-lists',
    category: 'Trade Tips',
    title: 'Building faster first-fix material lists for multi-plot jobs',
    excerpt: 'Group repeat cable cuts, fixings and conduit bends into saved purchasing lists to cut counter waiting time.',
    author: 'BBEW Trade Team',
    publishedAt: '2026-11-26T10:00:00Z',
    readTime: '3 min read',
    body: [
      'Separating first-fix consumables from second-fix accessories keeps site deliveries tidier and avoids losing packs of locknuts or cable clips between trades.',
      'Use Saved Baskets for standard room templates — such as a kitchen refit or flat first fix — and restore them with live validation whenever the next project starts.',
    ],
  },
];

export const POLICY_DOCS = {
  delivery: {
    slug: 'delivery',
    title: 'UK Delivery Information',
    updatedAt: '01/12/2026',
    intro: 'Options for trade counter collection and UK mainland deliveries across retail and trade orders.',
    sections: [
      { heading: 'Trade counter collection', body: 'Order or reserve your list and collect from our Birmingham counter. Bring your order number or job list reference. Same-day collection applies to stocked items confirmed by the team.' },
      { heading: 'Standard UK mainland courier', body: 'Parcels are dispatched Monday to Friday in protective packaging. Delivery estimates depend on order confirmation time, stock status and postcode zone.' },
      { heading: 'Heavy, long & palletised goods', body: 'Large cable drums, conduit lengths and bulk trade orders may require specialist carrier scheduling. Include site access notes and contact numbers at checkout.' },
    ],
  },
  'returns-policy': {
    slug: 'returns-policy',
    title: 'Returns, Cancellations & Refunds',
    updatedAt: '01/12/2026',
    intro: 'Clear steps for returning unused items, reporting transit damage and cancelling unpatched orders.',
    sections: [
      { heading: 'Unused stocked items', body: 'Request a return within 30 days of delivery. Items must be unused, complete with fittings and in original, unmarked packaging suitable for resale.' },
      { heading: 'Non-returnable items', body: 'Cut-to-length cable, special-order items and customised assemblies cannot be returned for change of mind, though statutory rights for faulty goods always apply.' },
      { heading: 'Damaged or faulty deliveries', body: 'Report visible damage or shortages within 48 hours via your account Returns centre or support tickets, attaching clear photographs of the item and outer packaging.' },
    ],
  },
  terms: {
    slug: 'terms',
    title: 'Terms and Conditions of Sale',
    updatedAt: '01/12/2026',
    intro: 'These preview terms outline how orders, pricing, VAT and accounts operate on the BBEW storefront.',
    sections: [
      { heading: '1. Preview notice', body: 'Products, brands, prices and imagery shown while running in mock preview mode are illustrative. Confirmed stock and pricing apply upon live launch.' },
      { heading: '2. Prices and VAT', body: 'All catalogue prices are displayed in GBP (£) with explicit Excl. VAT or Incl. VAT labelling. Orders are invoiced with UK VAT shown clearly per line and summary.' },
      { heading: '3. Orders & acceptance', body: 'A binding contract is formed when BBEW confirms acceptance and dispatch or collection readiness. Order, payment and fulfilment statuses are tracked separately.' },
      { heading: '4. Liability & installation', body: 'Electrical products must be installed and tested by a competent person in accordance with current UK wiring regulations (BS 7671).' },
    ],
  },
  privacy: {
    slug: 'privacy',
    title: 'Privacy Policy',
    updatedAt: '01/12/2026',
    intro: 'How BB Electrical Wholesalers handles personal and business contact information under UK GDPR.',
    sections: [
      { heading: 'Information we collect', body: 'When you create an account, apply for a Trade account or submit an enquiry, we collect contact details, delivery addresses, order history and supporting trade verification documents.' },
      { heading: 'How we use your data', body: 'We use your data strictly to fulfil orders, manage account security, verify trade applications, provide VAT invoices and answer support tickets.' },
      { heading: 'Your rights', body: 'You may request access, correction, export or closure of your account data via Privacy & Account Closure in your account settings or by contacting our team.' },
    ],
  },
};

export const ORDERS = [
  {
    id: 'BBEW-2026-90412',
    date: '2026-12-18T10:24:00Z',
    accountType: 'PERSONAL',
    orderStatus: 'DISPATCHED',
    paymentStatus: 'PAID',
    fulfilmentStatus: 'IN_TRANSIT',
    courier: 'DPD UK Next Day',
    trackingRef: '15509842100482',
    estimatedDelivery: '2026-12-20T16:00:00Z',
    poRef: 'Kitchen Refit',
    itemCount: 4,
    subtotalExcVat: '58.45',
    vatAmount: '11.69',
    deliveryExcVat: '4.95',
    totalIncVat: '76.08',
    shippingAddress: {
      label: 'Home Workshop',
      name: 'Oliver Bennett',
      line1: '14 Maple Road',
      city: 'Birmingham',
      postcode: 'B12 0AB',
    },
    items: [
      { productId: 'three-core-flex', variant: 1, name: '3-core flex cable', variantLabel: '10 m', sku: 'FLX-10', qty: 2, unitExcVat: '9.50', lineExcVat: '19.00', lineIncVat: '22.80' },
      { productId: 'led-floodlight', variant: 1, name: 'LED floodlight', variantLabel: '20 W', sku: 'FLD-20', qty: 1, unitExcVat: '18.00', lineExcVat: '18.00', lineIncVat: '21.60' },
      { productId: 'extractor-fan', variant: 0, name: 'Extractor fan', variantLabel: '100 mm', sku: 'FAN-100', qty: 1, unitExcVat: '19.95', lineExcVat: '19.95', lineIncVat: '23.94' },
      { productId: 'round-cable-clips', variant: 0, name: 'Round cable clips', variantLabel: '6 mm', sku: 'CLP-6', qty: 1, unitExcVat: '1.50', lineExcVat: '1.50', lineIncVat: '1.80' },
    ],
    timeline: [
      { label: 'Order placed', date: '2026-12-18T10:24:00Z', note: 'Payment authorised via Visa ending 4242', done: true },
      { label: 'Picked & packed', date: '2026-12-18T14:50:00Z', note: 'Checked at Birmingham trade warehouse', done: true },
      { label: 'Dispatched', date: '2026-12-19T06:15:00Z', note: 'Collected by DPD UK — depot hub Birmingham', done: true },
      { label: 'Out for delivery', date: '2026-12-20T08:00:00Z', note: 'Expected between 10:00 and 12:00', done: false },
    ],
  },
  {
    id: 'BBEW-2026-48192',
    date: '2026-12-16T09:12:00Z',
    accountType: 'GUEST',
    email: 'guest.buyer@example.co.uk',
    postcode: 'SW1A 1AA',
    orderStatus: 'DISPATCHED',
    paymentStatus: 'PAID',
    fulfilmentStatus: 'IN_TRANSIT',
    courier: 'Royal Mail Tracked 24',
    trackingRef: 'RM774129044GB',
    estimatedDelivery: '2026-12-19T18:00:00Z',
    poRef: '',
    itemCount: 2,
    subtotalExcVat: '30.65',
    vatAmount: '6.13',
    deliveryExcVat: '4.95',
    totalIncVat: '42.72',
    shippingAddress: {
      label: 'Delivery address',
      name: 'Samira Patel',
      line1: '10 Bridge Street',
      city: 'London',
      postcode: 'SW1A 1AA',
    },
    items: [
      { productId: 'smoke-alarm', variant: 1, name: 'Smoke alarm', variantLabel: 'Twin pack', sku: 'SMA-2', qty: 1, unitExcVat: '26.95', lineExcVat: '26.95', lineIncVat: '32.34' },
      { productId: 'filament-bulb', variant: 0, name: 'LED filament bulb', variantLabel: 'Warm white', sku: 'BLB-WW', qty: 1, unitExcVat: '3.70', lineExcVat: '3.70', lineIncVat: '4.44' },
    ],
    timeline: [
      { label: 'Order placed', date: '2026-12-16T09:12:00Z', note: 'Guest checkout completed', done: true },
      { label: 'Packed', date: '2026-12-16T15:00:00Z', note: 'Parcel sealed and labelled', done: true },
      { label: 'Dispatched', date: '2026-12-17T07:30:00Z', note: 'In transit with Royal Mail Tracked 24', done: true },
      { label: 'Delivered', date: '', note: 'Pending final scan', done: false },
    ],
  },
  {
    id: 'BBEW-2026-90388',
    date: '2026-12-15T16:40:00Z',
    accountType: 'PERSONAL',
    orderStatus: 'PENDING',
    paymentStatus: 'PENDING',
    fulfilmentStatus: 'UNFULFILLED',
    courier: 'Counter Collection',
    trackingRef: '—',
    estimatedDelivery: '2026-12-22T12:00:00Z',
    poRef: 'Utility Cupboard',
    itemCount: 3,
    subtotalExcVat: '11.40',
    vatAmount: '2.28',
    deliveryExcVat: '0.00',
    totalIncVat: '13.68',
    shippingAddress: {
      label: 'Birmingham Counter',
      name: 'Oliver Bennett',
      line1: 'BB Electrical Wholesalers',
      city: 'Birmingham',
      postcode: 'B12 0AA',
    },
    items: [
      { productId: 'brass-locknut', variant: 1, name: 'Brass locknut', variantLabel: 'M20', sku: 'LKN-20', qty: 10, unitExcVat: '0.55', lineExcVat: '5.50', lineIncVat: '6.60' },
      { productId: 'conduit-bend', variant: 0, name: 'Conduit bend', variantLabel: '20 mm', sku: 'BND-20', qty: 4, unitExcVat: '1.10', lineExcVat: '4.40', lineIncVat: '5.28' },
      { productId: 'brass-locknut', variant: 0, name: 'Brass locknut', variantLabel: 'M16', sku: 'LKN-16', qty: 3, unitExcVat: '0.50', lineExcVat: '1.50', lineIncVat: '1.80' },
    ],
    timeline: [
      { label: 'Order placed', date: '2026-12-15T16:40:00Z', note: 'Awaiting counter confirmation', done: true },
      { label: 'Payment pending', date: '', note: 'Pay on confirmation or online', done: false },
    ],
  },
  {
    id: 'BBEW-2026-90315',
    date: '2026-12-12T11:05:00Z',
    accountType: 'PERSONAL',
    orderStatus: 'PROCESSING',
    paymentStatus: 'PAID',
    fulfilmentStatus: 'PICKING',
    courier: 'DPD UK Next Day',
    trackingRef: 'Pending label',
    estimatedDelivery: '2026-12-21T16:00:00Z',
    poRef: 'Rear Garden Lights',
    itemCount: 2,
    subtotalExcVat: '65.00',
    vatAmount: '13.00',
    deliveryExcVat: '0.00',
    totalIncVat: '78.00',
    shippingAddress: {
      label: 'Home Workshop',
      name: 'Oliver Bennett',
      line1: '14 Maple Road',
      city: 'Birmingham',
      postcode: 'B12 0AB',
    },
    items: [
      { productId: 'led-floodlight', variant: 3, name: 'LED floodlight', variantLabel: '50 W', sku: 'FLD-50', qty: 2, unitExcVat: '32.50', lineExcVat: '65.00', lineIncVat: '78.00' },
    ],
    timeline: [
      { label: 'Order placed', date: '2026-12-12T11:05:00Z', note: 'Payment received', done: true },
      { label: 'Picking in warehouse', date: '2026-12-13T08:20:00Z', note: 'Awaiting carrier pickup', done: false },
    ],
  },
  {
    id: 'BBEW-2026-89940',
    date: '2026-11-28T13:18:00Z',
    accountType: 'PERSONAL',
    orderStatus: 'DELIVERED',
    paymentStatus: 'PAID',
    fulfilmentStatus: 'DELIVERED',
    courier: 'DPD UK Next Day',
    trackingRef: '15509841008812',
    estimatedDelivery: '2026-11-30T11:15:00Z',
    poRef: 'Loft Upgrade',
    itemCount: 3,
    subtotalExcVat: '79.45',
    vatAmount: '15.89',
    deliveryExcVat: '0.00',
    totalIncVat: '95.34',
    shippingAddress: {
      label: 'Home Workshop',
      name: 'Oliver Bennett',
      line1: '14 Maple Road',
      city: 'Birmingham',
      postcode: 'B12 0AB',
    },
    items: [
      { productId: 'turret-camera', variant: 0, name: 'Turret camera', variantLabel: '2 MP', sku: 'CAM-2', qty: 1, unitExcVat: '54.50', lineExcVat: '54.50', lineIncVat: '65.40' },
      { productId: 'extractor-fan', variant: 1, name: 'Extractor fan', variantLabel: '125 mm', sku: 'FAN-125', qty: 1, unitExcVat: '24.95', lineExcVat: '24.95', lineIncVat: '29.94' },
    ],
    timeline: [
      { label: 'Order placed', date: '2026-11-28T13:18:00Z', note: 'Payment received', done: true },
      { label: 'Dispatched', date: '2026-11-29T07:00:00Z', note: 'DPD UK Next Day', done: true },
      { label: 'Delivered', date: '2026-11-30T11:15:00Z', note: 'Signed for by O. Bennett', done: true },
    ],
  },
  {
    id: 'BBEW-2026-89710',
    date: '2026-11-19T14:02:00Z',
    accountType: 'PERSONAL',
    orderStatus: 'CANCELLED',
    paymentStatus: 'REFUNDED',
    fulfilmentStatus: 'CANCELLED',
    courier: 'Counter Collection',
    trackingRef: '—',
    estimatedDelivery: '',
    poRef: 'Duplicate Entry',
    itemCount: 1,
    subtotalExcVat: '14.95',
    vatAmount: '2.99',
    deliveryExcVat: '0.00',
    totalIncVat: '17.94',
    shippingAddress: {
      label: 'Home Workshop',
      name: 'Oliver Bennett',
      line1: '14 Maple Road',
      city: 'Birmingham',
      postcode: 'B12 0AB',
    },
    items: [
      { productId: 'smoke-alarm', variant: 0, name: 'Smoke alarm', variantLabel: 'Single', sku: 'SMA-1', qty: 1, unitExcVat: '14.95', lineExcVat: '14.95', lineIncVat: '17.94' },
    ],
    timeline: [
      { label: 'Order placed', date: '2026-11-19T14:02:00Z', note: '', done: true },
      { label: 'Cancelled by customer', date: '2026-11-19T14:30:00Z', note: 'Refund processed in full', done: true },
    ],
  },
  {
    id: 'BBEW-2026-89402',
    date: '2026-11-08T09:45:00Z',
    accountType: 'PERSONAL',
    orderStatus: 'RETURNED',
    paymentStatus: 'PARTIALLY_REFUNDED',
    fulfilmentStatus: 'RETURNED',
    courier: 'DPD Returns',
    trackingRef: 'RET-2026-0041',
    estimatedDelivery: '',
    poRef: 'Hallway Lights',
    itemCount: 2,
    subtotalExcVat: '37.00',
    vatAmount: '7.40',
    deliveryExcVat: '0.00',
    totalIncVat: '44.40',
    shippingAddress: {
      label: 'Home Workshop',
      name: 'Oliver Bennett',
      line1: '14 Maple Road',
      city: 'Birmingham',
      postcode: 'B12 0AB',
    },
    items: [
      { productId: 'led-floodlight', variant: 0, name: 'LED floodlight', variantLabel: '10 W', sku: 'FLD-10', qty: 2, unitExcVat: '12.50', lineExcVat: '25.00', lineIncVat: '30.00' },
      { productId: 'filament-bulb', variant: 1, name: 'LED filament bulb', variantLabel: 'Cool white', sku: 'BLB-CW', qty: 3, unitExcVat: '4.00', lineExcVat: '12.00', lineIncVat: '14.40' },
    ],
    timeline: [
      { label: 'Delivered', date: '2026-11-10T10:00:00Z', note: 'Delivered in good condition', done: true },
      { label: 'Return requested', date: '2026-11-14T15:20:00Z', note: 'RET-2026-0041 approved', done: true },
      { label: 'Refund issued', date: '2026-11-18T11:10:00Z', note: 'Credit note CN-2026-0029 generated', done: true },
    ],
  },
];

export const TRADE_ORDERS = [
  {
    id: 'ORD-2026-8790',
    date: '2026-12-17T08:10:00Z',
    accountType: 'TRADE',
    orderStatus: 'DISPATCHED',
    paymentStatus: 'ON_ACCOUNT',
    fulfilmentStatus: 'IN_TRANSIT',
    poRef: 'PO-CAM-4412',
    projectRef: 'Camden Fit-Out Phase 2',
    siteName: 'Camden Wharf Site B',
    itemCount: 18,
    subtotalExcVat: '462.50',
    vatAmount: '92.50',
    totalIncVat: '555.00',
    items: [
      { productId: 'three-core-flex', variant: 3, name: '3-core flex cable', variantLabel: '50 m', sku: 'FLX-50', qty: 5, unitExcVat: '38.00', lineExcVat: '190.00', lineIncVat: '228.00' },
      { productId: 'turret-camera', variant: 1, name: 'Turret camera', variantLabel: '4 MP', sku: 'CAM-4', qty: 3, unitExcVat: '66.50', lineExcVat: '199.50', lineIncVat: '239.40' },
      { productId: 'round-cable-clips', variant: 2, name: 'Round cable clips', variantLabel: '10 mm', sku: 'CLP-10', qty: 10, unitExcVat: '2.55', lineExcVat: '25.50', lineIncVat: '30.60' },
      { productId: 'extractor-fan', variant: 2, name: 'Extractor fan', variantLabel: '150 mm', sku: 'FAN-150', qty: 2, unitExcVat: '23.75', lineExcVat: '47.50', lineIncVat: '57.00' },
    ],
  },
  {
    id: 'ORD-2026-8645',
    date: '2026-12-03T13:20:00Z',
    accountType: 'TRADE',
    orderStatus: 'DELIVERED',
    paymentStatus: 'PAID',
    fulfilmentStatus: 'DELIVERED',
    poRef: 'PO-SOL-219',
    projectRef: 'Solihull Office Lighting',
    siteName: 'Unit 4, Solihull Business Park',
    itemCount: 14,
    subtotalExcVat: '312.00',
    vatAmount: '62.40',
    totalIncVat: '374.40',
    items: [
      { productId: 'led-floodlight', variant: 2, name: 'LED floodlight', variantLabel: '30 W', sku: 'FLD-30', qty: 10, unitExcVat: '22.00', lineExcVat: '220.00', lineIncVat: '264.00' },
      { productId: 'smoke-alarm', variant: 1, name: 'Smoke alarm', variantLabel: 'Twin pack', sku: 'SMA-2', qty: 4, unitExcVat: '23.00', lineExcVat: '92.00', lineIncVat: '110.40' },
    ],
  },
];

export const QUOTATIONS = [
  {
    id: 'QUO-2026-1045',
    project: 'Flat 14 Full Rewire',
    status: 'DRAFT',
    createdAt: '2026-12-19T14:00:00Z',
    validUntil: '2027-01-19T23:59:00Z',
    itemCount: 4,
    subtotalExcVat: '168.50',
    vatAmount: '33.70',
    totalIncVat: '202.20',
    notes: 'Include 10% contingency for cable runs if possible.',
    items: [
      { sku: 'FLX-25', name: '3-core flex cable (25 m)', qty: 4, unitExcVat: '22.50', lineExcVat: '90.00' },
      { sku: 'CLP-8', name: 'Round cable clips (8 mm, pack of 100)', qty: 10, unitExcVat: '2.45', lineExcVat: '24.50' },
      { sku: 'SMA-2', name: 'Smoke alarm (Twin pack)', qty: 2, unitExcVat: '26.95', lineExcVat: '53.90' },
    ],
  },
  {
    id: 'QUO-2026-1042',
    project: 'Digbeth Studio Floodlights',
    status: 'SUBMITTED',
    createdAt: '2026-12-16T09:15:00Z',
    validUntil: '2027-01-16T23:59:00Z',
    itemCount: 2,
    subtotalExcVat: '245.00',
    vatAmount: '49.00',
    totalIncVat: '294.00',
    notes: 'Deliver before 10:00 if approved.',
    items: [
      { sku: 'FLD-50', name: 'LED floodlight (50 W)', qty: 6, unitExcVat: '32.50', lineExcVat: '195.00' },
      { sku: 'BND-25', name: 'Conduit bend (25 mm)', qty: 20, unitExcVat: '2.50', lineExcVat: '50.00' },
    ],
  },
  {
    id: 'QUO-2026-1038',
    project: 'Camden Fit-Out Phase 2',
    status: 'RECEIVED',
    createdAt: '2026-12-10T11:30:00Z',
    validUntil: '2027-01-10T23:59:00Z',
    itemCount: 5,
    subtotalExcVat: '1240.00',
    vatAmount: '248.00',
    totalIncVat: '1488.00',
    notes: 'Trade Tier 2 pricing applied. Valid for 30 days from issue.',
    items: [
      { sku: 'FLX-50', name: '3-core flex cable (50 m)', qty: 10, unitExcVat: '37.50', lineExcVat: '375.00' },
      { sku: 'CAM-4', name: 'Turret camera (4 MP)', qty: 8, unitExcVat: '65.00', lineExcVat: '520.00' },
      { sku: 'FAN-125', name: 'Extractor fan (125 mm)', qty: 15, unitExcVat: '23.00', lineExcVat: '345.00' },
    ],
  },
  {
    id: 'QUO-2026-0991',
    project: 'Jewellery Quarter Lighting',
    status: 'EXPIRED',
    createdAt: '2026-10-12T10:00:00Z',
    validUntil: '2026-11-12T23:59:00Z',
    itemCount: 3,
    subtotalExcVat: '380.00',
    vatAmount: '76.00',
    totalIncVat: '456.00',
    notes: 'Expired quote — request a refreshed price list to proceed.',
    items: [
      { sku: 'BLB-WW', name: 'LED filament bulb (Warm white)', qty: 60, unitExcVat: '3.50', lineExcVat: '210.00' },
      { sku: 'FLD-20', name: 'LED floodlight (20 W)', qty: 10, unitExcVat: '17.00', lineExcVat: '170.00' },
    ],
  },
];

export const SAVED_BASKETS = [
  {
    id: 'sb-kitchen-downlights',
    name: 'Kitchen & First Fix',
    updatedAt: '2026-12-17T16:10:00Z',
    itemCount: 4,
    subtotalExcVat: '86.35',
    totalIncVat: '103.62',
    notes: 'Standard residential kitchen package',
    items: [
      { productId: 'three-core-flex', variant: 1, sku: 'FLX-10', name: '3-core flex cable', variantLabel: '10 m', qty: 3, unitExcVat: '9.50', lineExcVat: '28.50', status: 'IN_STOCK' },
      { productId: 'extractor-fan', variant: 0, sku: 'FAN-100', name: 'Extractor fan', variantLabel: '100 mm', qty: 2, unitExcVat: '19.95', lineExcVat: '39.90', status: 'IN_STOCK' },
      { productId: 'smoke-alarm', variant: 0, sku: 'SMA-1', name: 'Smoke alarm', variantLabel: 'Single', qty: 1, unitExcVat: '14.95', lineExcVat: '14.95', status: 'LOW_STOCK' },
      { productId: 'round-cable-clips', variant: 1, sku: 'CLP-8', name: 'Round cable clips', variantLabel: '8 mm', qty: 2, unitExcVat: '2.45', lineExcVat: '4.90', status: 'PRICE_CHANGED' },
    ],
  },
  {
    id: 'sb-outdoor-security',
    name: 'Outdoor Lighting & CCTV',
    updatedAt: '2026-12-11T12:45:00Z',
    itemCount: 2,
    subtotalExcVat: '127.00',
    totalIncVat: '152.40',
    notes: 'Driveway & garage perimeter bundle',
    items: [
      { productId: 'turret-camera', variant: 1, sku: 'CAM-4', name: 'Turret camera', variantLabel: '4 MP', qty: 1, unitExcVat: '72.50', lineExcVat: '72.50', status: 'IN_STOCK' },
      { productId: 'led-floodlight', variant: 2, sku: 'FLD-30', name: 'LED floodlight', variantLabel: '30 W', qty: 2, unitExcVat: '24.50', lineExcVat: '49.00', status: 'IN_STOCK' },
    ],
  },
];

export const SAVED_QUICK_ORDERS = [
  {
    id: 'qo-first-fix',
    name: 'Standard Van Restock',
    updatedAt: '2026-12-14T07:50:00Z',
    lines: 4,
    codes: 'FLX-10 x4\nCLP-8 x10\nLKN-20 x25\nBND-20 x12',
    subtotalExcVat: '89.45',
  },
  {
    id: 'qo-alarm-pack',
    name: 'Landlord Safety Pack',
    updatedAt: '2026-12-06T15:20:00Z',
    lines: 2,
    codes: 'SMA-2 x3\nBLB-WW x10',
    subtotalExcVat: '118.35',
  },
];

export const INVOICES = [
  {
    id: 'INV-2026-0142',
    orderId: 'BBEW-2026-90412',
    issuedAt: '2026-12-18T12:00:00Z',
    dueAt: '2027-01-17T23:59:00Z',
    status: 'PAID',
    poRef: 'Kitchen Refit',
    subtotalExcVat: '58.45',
    vatAmount: '11.69',
    totalIncVat: '76.08',
    accountName: 'Oliver Bennett',
    billingAddress: '14 Maple Road, Birmingham, B12 0AB',
    lines: [
      { sku: 'FLX-10', description: '3-core flex cable — 10 m', qty: 2, unitExcVat: '9.50', net: '19.00', vat: '3.80' },
      { sku: 'FLD-20', description: 'LED floodlight — 20 W', qty: 1, unitExcVat: '18.00', net: '18.00', vat: '3.60' },
      { sku: 'FAN-100', description: 'Extractor fan — 100 mm', qty: 1, unitExcVat: '19.95', net: '19.95', vat: '3.99' },
      { sku: 'CLP-6', description: 'Round cable clips — 6 mm', qty: 1, unitExcVat: '1.50', net: '1.50', vat: '0.30' },
    ],
  },
  {
    id: 'INV-2026-0129',
    orderId: 'ORD-2026-8790',
    issuedAt: '2026-12-17T10:00:00Z',
    dueAt: '2027-01-16T23:59:00Z',
    status: 'DUE',
    poRef: 'PO-CAM-4412',
    subtotalExcVat: '462.50',
    vatAmount: '92.50',
    totalIncVat: '555.00',
    accountName: 'Bennett Electrical Services Ltd',
    billingAddress: 'Unit 7, Camden Wharf, London, NW1 8AB',
    lines: [
      { sku: 'FLX-50', description: '3-core flex cable — 50 m', qty: 5, unitExcVat: '38.00', net: '190.00', vat: '38.00' },
      { sku: 'CAM-4', description: 'Turret camera — 4 MP', qty: 3, unitExcVat: '66.50', net: '199.50', vat: '39.90' },
      { sku: 'CLP-10', description: 'Round cable clips — 10 mm', qty: 10, unitExcVat: '2.55', net: '25.50', vat: '5.10' },
      { sku: 'FAN-150', description: 'Extractor fan — 150 mm', qty: 2, unitExcVat: '23.75', net: '47.50', vat: '9.50' },
    ],
  },
];

export const CREDIT_NOTES = [
  {
    id: 'CN-2026-0029',
    invoiceId: 'INV-2026-0118',
    returnId: 'RET-2026-0041',
    issuedAt: '2026-11-18T11:10:00Z',
    status: 'ISSUED',
    reason: 'Returned unused LED floodlights & bulbs',
    subtotalExcVat: '37.00',
    vatAmount: '7.40',
    totalIncVat: '44.40',
    accountName: 'Oliver Bennett',
    lines: [
      { sku: 'FLD-10', description: 'LED floodlight — 10 W', qty: 2, unitExcVat: '12.50', net: '25.00', vat: '5.00' },
      { sku: 'BLB-CW', description: 'LED filament bulb — Cool white', qty: 3, unitExcVat: '4.00', net: '12.00', vat: '2.40' },
    ],
  },
];

export const RETURNS = [
  {
    id: 'RET-2026-0041',
    orderId: 'BBEW-2026-89402',
    createdAt: '2026-11-14T15:20:00Z',
    status: 'REFUNDED',
    reason: 'Ordered incorrect wattage / finish',
    refundExcVat: '37.00',
    refundVat: '7.40',
    refundIncVat: '44.40',
    creditNoteId: 'CN-2026-0029',
    items: [
      { name: 'LED floodlight — 10 W', sku: 'FLD-10', qty: 2, reason: 'Incorrect wattage' },
      { name: 'LED filament bulb — Cool white', sku: 'BLB-CW', qty: 3, reason: 'Unneeded stock' },
    ],
    timeline: [
      { label: 'Return requested', date: '2026-11-14T15:20:00Z', note: 'Submitted online with photo evidence', done: true },
      { label: 'Approved by counter team', date: '2026-11-15T09:40:00Z', note: 'DPD return label sent', done: true },
      { label: 'Stock received & inspected', date: '2026-11-17T14:15:00Z', note: 'All items in original packaging', done: true },
      { label: 'Refund issued', date: '2026-11-18T11:10:00Z', note: '£44.40 Incl. VAT returned to Visa 4242', done: true },
    ],
  },
];

export const ADDRESSES = [
  {
    id: 'addr-home',
    scope: 'PERSONAL',
    label: 'Home Workshop',
    recipient: 'Oliver Bennett',
    line1: '14 Maple Road',
    line2: 'Moseley',
    city: 'Birmingham',
    postcode: 'B12 0AB',
    phone: '07700 900412',
    isDefaultShipping: true,
    isDefaultBilling: true,
    deliveryNotes: 'Leave inside side porch gate if unanswered.',
  },
  {
    id: 'addr-studio',
    scope: 'PERSONAL',
    label: 'Studio Workshop — Camden',
    recipient: 'Oliver Bennett',
    line1: '22 Chalk Farm Road',
    line2: 'Unit 2B',
    city: 'London',
    postcode: 'NW1 8AG',
    phone: '07700 900412',
    isDefaultShipping: false,
    isDefaultBilling: false,
    deliveryNotes: 'Buzz Unit 2B at main courtyard.',
  },
  {
    id: 'addr-hq',
    scope: 'BUSINESS',
    label: 'Head Office & Billing',
    recipient: 'Accounts Payable',
    line1: 'Unit 7, Camden Wharf',
    line2: 'Jamestown Road',
    city: 'London',
    postcode: 'NW1 8AB',
    phone: '020 7946 0821',
    isDefaultShipping: false,
    isDefaultBilling: true,
    deliveryNotes: 'Main reception open 07:30–17:00 Mon–Fri.',
  },
  {
    id: 'addr-site-b',
    scope: 'BUSINESS',
    label: 'Camden Wharf Site B',
    recipient: 'Site Manager — D. Kaur',
    line1: 'Plot 14, Camden Wharf',
    line2: 'Gate 3 Delivery Bay',
    city: 'London',
    postcode: 'NW1 8AF',
    phone: '07700 900881',
    isDefaultShipping: true,
    isDefaultBilling: false,
    deliveryNotes: 'Call 15 mins prior to arrival. Hi-vis required.',
  },
];

export const SUPPORT_TICKETS = [
  {
    id: 'SUP-2026-0814',
    subject: 'Hairline scratch on brushed steel socket (ORD-2026-8841)',
    category: 'Order & Product Quality',
    status: 'OPEN',
    orderRef: 'BBEW-2026-89940',
    createdAt: '2026-12-16T10:30:00Z',
    updatedAt: '2026-12-18T14:20:00Z',
    messages: [
      {
        id: 'm1',
        author: 'Oliver Bennett',
        role: 'CUSTOMER',
        sentAt: '2026-12-16T10:30:00Z',
        body: 'One outer faceplate had a faint scratch out of the box. I have attached a close-up photo for your counter team to inspect.',
        attachments: [{ name: 'faulty-socket-photo.jpg', size: '1.8 MB', type: 'image' }],
      },
      {
        id: 'm2',
        author: 'Harpreet — BBEW Counter',
        role: 'STAFF',
        sentAt: '2026-12-18T14:20:00Z',
        body: 'Thanks Oliver. We have checked batch stock and can send a replacement out on tomorrow’s van or hold one at the counter for you. Let us know which suits best.',
        attachments: [],
      },
    ],
  },
  {
    id: 'SUP-2026-0792',
    subject: 'Requesting copy of VAT invoice for October delivery',
    category: 'Invoices & Accounts',
    status: 'RESOLVED',
    orderRef: 'BBEW-2026-89402',
    createdAt: '2026-12-01T09:15:00Z',
    updatedAt: '2026-12-01T13:45:00Z',
    messages: [
      {
        id: 'm3',
        author: 'Oliver Bennett',
        role: 'CUSTOMER',
        sentAt: '2026-12-01T09:15:00Z',
        body: 'Could you confirm whether the PDF invoice matches our updated company address?',
        attachments: [],
      },
      {
        id: 'm4',
        author: 'BBEW Accounts',
        role: 'STAFF',
        sentAt: '2026-12-01T13:45:00Z',
        body: 'Confirmed — your reissued invoice is now available in the Invoice section of your account.',
        attachments: [],
      },
    ],
  },
];

export const NOTIFICATIONS = [
  { id: 'n1', category: 'ORDER', title: 'Order BBEW-2026-90412 dispatched', body: 'Your parcel has been collected by DPD UK Next Day.', createdAt: '2026-12-19T06:15:00Z', read: false, href: '/account/orders/tracking?id=BBEW-2026-90412' },
  { id: 'n4', category: 'SUPPORT', title: 'New reply on SUP-2026-0814', body: 'Harpreet replied with replacement options for your faceplate.', createdAt: '2026-12-18T14:20:00Z', read: false, href: '/account/support/view?id=SUP-2026-0814' },
  { id: 'n2', category: 'QUOTATION', title: 'Quotation QUO-2026-1038 response received', body: 'Trade Tier 2 pricing for Camden Fit-Out Phase 2 is ready to review.', createdAt: '2026-12-10T11:30:00Z', read: false, href: '/account/quotations/view?id=QUO-2026-1038' },
  { id: 'n3', category: 'REFUND', title: 'Refund of £44.40 processed for RET-2026-0041', body: 'Credit Note CN-2026-0029 issued; card refund sent to Visa ending 4242.', createdAt: '2026-11-18T11:10:00Z', read: true, href: '/account/returns/view?id=RET-2026-0041&view=timeline' },
  { id: 'n5', category: 'SECURITY', title: 'New sign-in verified from London, UK', body: 'Security alert sent to your verified account email.', createdAt: '2026-11-15T14:06:00Z', read: true, href: '/account/security/sessions' },
];

export const NOTIFICATION_PREFERENCES = { orders: true, quotesReturns: true, productLaunches: false, offers: false };

export const PROFILE = {
  firstName: 'Oliver',
  lastName: 'Bennett',
  email: 'oliver.bennett@example.co.uk',
  emailVerified: true,
  phone: '07700 900412',
  vatDisplay: 'INCL',
  marketingEmail: false,
  mfaEnabled: true,
  mfaAddedAt: '2026-10-18T09:00:00Z',
  recoveryCodesLeft: 8,
  passwordUpdatedAt: '2026-10-18T09:05:00Z',
  accountType: 'PERSONAL',
  accountStatus: 'ACTIVE',
  memberSince: '2025-03-14T10:00:00Z',
};

export const SESSIONS = [
  { id: 's1', device: 'Chrome on Windows 11', location: 'Birmingham, UK', lastActive: '2026-12-21T09:58:00Z', current: true, mfaVerified: true },
  { id: 's2', device: 'Safari on iPhone 15 Pro', location: 'Birmingham, UK', lastActive: '2026-12-20T18:12:00Z', current: false },
  { id: 's3', device: 'Edge on Office Laptop', location: 'London, UK', lastActive: '2026-12-15T14:04:00Z', current: false },
];

export const ACCOUNT_CONTEXTS = [
  {
    id: 'ctx-personal',
    type: 'PERSONAL',
    name: 'Oliver Bennett',
    subtitle: 'Personal Retail Account',
    accountStatus: 'ACTIVE',
    tradeStatus: null,
    tier: 'Retail Standard',
    currency: 'GBP',
  },
  {
    id: 'ctx-business',
    type: 'BUSINESS',
    name: 'Bennett Electrical Services Ltd',
    accountNumber: 'TRD-2026-0842',
    subtitle: 'Approved Trade Account · Tier 2',
    accountStatus: 'ACTIVE',
    tradeStatus: 'APPROVED',
    tier: 'Trade Tier 2',
    currency: 'GBP',
    creditTerms: '30 days end of month',
  },
];

export const TRADE_COMPANY = {
  companyName: 'Bennett Electrical Services Ltd',
  tradingName: 'Bennett Electrical',
  registrationNumber: '12489031',
  vatNumber: 'GB 342 8912 04',
  primaryContact: 'Oliver Bennett',
  accountsEmail: 'accounts@bennettelectrical.example.co.uk',
  phone: '020 7946 0821',
  website: 'www.bennettelectrical.example.co.uk',
  accountStatus: 'ACTIVE',
  tradeStatus: 'APPROVED',
  tier: 'Tier 2 Trade',
  verificationStatus: 'PENDING_UPDATE_REVIEW',
  creditLimitExcVat: '10000.00',
  creditUsedExcVat: '2415.00',
  paymentTerms: '30 Days Net',
  memberSince: '2025-06-01T09:00:00Z',
};

export const TRADE_PRICING_ITEMS = [
  { sku: 'FLX-50', name: '3-core flex cable (50 m)', category: 'Electrical', listExcVat: '42.00', tradeExcVat: '37.50', tradeIncVat: '45.00', savingPct: '10.7%' },
  { sku: 'FLD-30', name: 'LED floodlight (30 W)', category: 'Lighting', listExcVat: '24.50', tradeExcVat: '21.50', tradeIncVat: '25.80', savingPct: '12.2%' },
  { sku: 'CAM-4', name: 'Turret camera (4 MP)', category: 'Security & fire', listExcVat: '72.50', tradeExcVat: '65.00', tradeIncVat: '78.00', savingPct: '10.3%' },
  { sku: 'FAN-125', name: 'Extractor fan (125 mm)', category: 'Electrical', listExcVat: '24.95', tradeExcVat: '22.45', tradeIncVat: '26.94', savingPct: '10.0%' },
  { sku: 'SMA-2', name: 'Smoke alarm (Twin pack)', category: 'Security & fire', listExcVat: '26.95', tradeExcVat: '23.00', tradeIncVat: '27.60', savingPct: '14.7%' },
  { sku: 'CLP-10', name: 'Round cable clips (10 mm)', category: 'Electrical', listExcVat: '2.85', tradeExcVat: '2.50', tradeIncVat: '3.00', savingPct: '12.3%' },
];

export const TRADE_DISCOUNTS = [
  { id: 'td-1', title: 'Cable & Flex Volume Rebate', scope: 'Field & Wire cables', discount: 'Up to 12% off', eligibility: 'Tier 2 approved', validUntil: '31/03/2027' },
  { id: 'td-2', title: 'Commercial Floodlight Packs', scope: 'Asterby outdoor lighting', discount: '10% off 6+ units', eligibility: 'All approved trade', validUntil: '28/02/2027' },
  { id: 'td-3', title: 'Fire & Security Project Support', scope: 'Clearstead alarms & CCTV', discount: 'Custom quote pricing', eligibility: 'Projects over £500 Excl. VAT', validUntil: 'Ongoing' },
];

export const QUANTITY_TIERS = [
  {
    sku: 'FLX-50',
    name: '3-core flex cable (50 m)',
    tiers: [
      { range: '1–4 cuts', excVat: '42.00', incVat: '50.40', note: 'Standard price' },
      { range: '5–9 cuts', excVat: '38.00', incVat: '45.60', note: 'Trade Break 1' },
      { range: '10+ cuts', excVat: '35.50', incVat: '42.60', note: 'Best pallet rate' },
    ],
  },
  {
    sku: 'FLD-20',
    name: 'LED floodlight (20 W)',
    tiers: [
      { range: '1–5 units', excVat: '18.00', incVat: '21.60', note: 'Standard price' },
      { range: '6–19 units', excVat: '16.50', incVat: '19.80', note: 'Box rate' },
      { range: '20+ units', excVat: '15.25', incVat: '18.30', note: 'Project rate' },
    ],
  },
  {
    sku: 'CLP-8',
    name: 'Round cable clips (8 mm, pack of 100)',
    tiers: [
      { range: '1–9 packs', excVat: '2.45', incVat: '2.94', note: 'Standard price' },
      { range: '10–24 packs', excVat: '2.15', incVat: '2.58', note: 'Outer carton' },
      { range: '25+ packs', excVat: '1.90', incVat: '2.28', note: 'Best trade rate' },
    ],
  },
];

export const TRADE_ANALYTICS = {
  spendThisQuarterExcVat: '4820.50',
  ordersPlaced: 14,
  estimatedSavingsExcVat: '612.40',
  openQuotesCount: 2,
  monthlySpend: [
    { month: 'Jul', value: 620 },
    { month: 'Aug', value: 890 },
    { month: 'Sep', value: 740 },
    { month: 'Oct', value: 1120 },
    { month: 'Nov', value: 1450 },
    { month: 'Dec', value: 980 },
  ],
  topCategories: [
    { name: 'Electrical & Cable', share: 48, totalExcVat: '2313.84' },
    { name: 'Lighting', share: 31, totalExcVat: '1494.36' },
    { name: 'Security & Fire', share: 21, totalExcVat: '1012.30' },
  ],
};
