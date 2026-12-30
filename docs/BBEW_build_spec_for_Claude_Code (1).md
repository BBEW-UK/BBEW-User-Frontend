# BBEW — "Just ask BB." Storefront: Build Spec for Claude Code

> **Goal:** Rebuild the reference site (`https://counter-study-02f3c.anshumlal123.chatgpt.site/`) **pixel-for-pixel and behaviour-for-behaviour**, using the **Google Stitch export files already in this project** as the visual source of truth.
>
> **Before you write any code:**
> 1. List every Stitch file in the repo (HTML screens, PNG previews, `DESIGN.md`/theme JSON, images, SVGs). Map each one to a page or section below.
> 2. Where a Stitch file and this spec disagree on **layout or styling**, follow Stitch. Where Stitch is missing a screen or a behaviour, follow this spec.
> 3. Reuse the Stitch images and SVGs. If an asset named below is missing, write it down in `MISSING_ASSETS.md` and use a neutral placeholder with the same aspect ratio.
> 4. Keep the stack simple to match the reference: **static HTML + 2 CSS files + 2 vanilla JS files, no framework, no build step**. (If the project already uses a framework, keep the same file split inside it.)

---

## 1. File / route structure (mirrors the reference)

```
/index.html                     Home
/products/index.html            Product listing ("Our products")
/products/<id>/index.html       Product detail (one per product, 9 total). Or one template plus JS rendering from ?id / path
/style.css                      Tokens, base, header, hero, home sections, footer
/store.css                      Cards, listing, PDP, dialogs, basket, mega-menu
/range.js                       Product data + helpers (categories, products, money(), withVAT(), lookup())
/counter.js                     All UI behaviour (basket, VAT toggle, dialogs, slider, compare, quick order)
/assets/                        Logo.svg, Sweep_Yellow.svg, flex-hero.webp, flex.webp, fan.png, Light.jpg,
                                Alarm.jpg, Nut.jpg, Clip.jpg, Bend.jpg, filament.webp, turret.webp,
                                People.jpg, Inside.jpg
```

Routes in the reference: `/`, `/products/`, `/products/three-core-flex/`, `/products/led-floodlight/`, etc. In-page anchors: `#main`, `#family`, `#counter`.

---

## 2. Design tokens (copy exactly)

```css
:root{
  --ink:#191a18;      /* text, dark buttons, footer bg */
  --sun:#ffce20;      /* brand yellow */
  --mist:#f3f3ef;     /* light grey pills, photo bg, rail bg */
  --paper:#fbf3e4;    /* warm cream panels */
  --line:#e3e4dd;     /* dividers */
  --slate:#5d605a;    /* secondary text */
  --frost:rgba(255,255,255,.84);
  --pad:4.55vw;                               /* page side padding */
  --top:clamp(5.4rem,6.75vw,7rem);            /* header height */
  --rail:5.6rem;                              /* category rail height */
  --curve:clamp(1.5rem,2.1vw,2.25rem);        /* big panel radius */
  --gap:clamp(1rem,1.65vw,1.8rem);
  --float:0 12px 46px #1e1b0c14, 0 3px 10px #1d1a0b06;
  color:var(--ink); background:#fff;
  font:450 100%/1.44 Archivo, Arial, sans-serif;
  letter-spacing:-0.016em;
  -webkit-font-smoothing:antialiased;
  scroll-padding-top:calc(var(--top) + var(--rail) + .5rem);
}
```

**Fonts** (Google Fonts):
- **Archivo** (variable). Weights used: 450 body, 560–610 buttons and labels, 650 card titles, 700 prices.
- **Fraunces**, weight 700, for all display headings (h1/h2): tight tracking of about −0.038em and line-height about 1.03.

**Measured type and sizes (at a 914px viewport, so scale them fluidly with clamp):**

| Element | Font | Size | Weight | Other |
|---|---|---|---|---|
| h1 hero ("Just ask BB.") | Fraunces | ≈44px at 914, larger on desktop | 700 | tracking −1.7px |
| Section h2 | Fraunces | ≈40–48px | 700 | |
| Card title h3 | Archivo | 19.2px | 650 | tracking −0.67px |
| Card price | Archivo | 24.8px | 700 | tracking −1.1px |
| Brand / code line (`.make`) | Archivo | 14.7px | 610 | color `--slate`, a thin vertical divider between brand and SKU |
| Rail buttons | Archivo | 14.6px | 580 | height ≈43px, radius ≈15px |
| `.btn` | Archivo | 16px | 560 | height ≈49px, radius ≈15.5px, padding 0 13px |
| Search input | Archivo | 15.2px | | inside a `--mist` pill |

**Radii:** big panels use `--curve` (~24–36px); cards and photos about 18px; buttons 14–16px; the rail container about 23px.

**Buttons:**
- `.btn.dark`: ink background, white text
- `.btn.yellow`: sun background, ink text
- `.btn.outline`: white background with a 1px ink/line border
- `.icon-button`: square, about 45px. `.add-btn` is a yellow square holding a “+”. `.compare-btn` is a white circle holding a “columns” icon, placed top-right on the card photo.
- `.text-link`: an underlined text button
- Icons: thin-stroke line icons (Lucide-style, 1.75 stroke)

**Motion:** one keyframe, `appear`, which fades and lifts sections and cards as they enter. Respect `prefers-reduced-motion`.

---

## 3. Global chrome (every page)

### 3.1 Skip link
`a.skip`, "Skip to content", pointing to `#main`.

### 3.2 Sticky header (`header > .wrap.bar`, 80px, `rgba(255,255,255,.93)` with backdrop blur)
Left to right:
1. **Logo**: `assets/Logo.svg` (575×144). A yellow triple-stroke “B” mark with “BBEW” in ink.
2. **Search box** (`form.searchbox`): a mist pill with the placeholder “Search products or codes” and a yellow square search button on the right. A suggestions dropdown sits under it (an empty `div`, filled by `suggestRange()`). Matches by name, SKU, or the `terms` keywords.
3. **VAT toggle** (`.tax`): a segmented control with two buttons, **Inc VAT** and **Ex VAT**. The active segment is an ink pill with white text. The default is **Ex VAT**.
4. **Account tools** (`nav.account-tools`, hidden under about 1130px and moved into the Menu dialog): Trade account, Quick order, Compare (with a `.comp-count` badge), Sign in (`.userlabel`).
5. **Basket button**: `.btn.dark` with a cart icon, “Basket”, and a yellow circular count badge.
6. **Hamburger** `.icon-button`, which opens the **Menu** dialog.

### 3.3 Category rail (`.rail.wrap`, sticky directly under the header)
A mist rounded container that scrolls horizontally on small screens. Items:
- **All categories** (ink pill with a grid icon; opens the mega-menu)
- Electrical ▾, Lighting ▾, Security & fire ▾, Shop by brand ▾
- **Offers** (`a.deal`, tag icon), **Clearance**

**Mega-menu** (a white floating panel with `--float` shadow, large radius and an ✕ close button), in 3 columns:
- **Categories**: Electrical (active state: yellow pill with ›), Lighting ›, Security & fire ›, then “All products”
- **The active category's products**, e.g. 3-core flex cable, Brass locknut, Round cable clips, Conduit bend, Extractor fan, with a divider and then “Shop Electrical”
- **Popular products**: 3 rows of thumbnail + name + “5 m · FLX-5” + price on the right, with the footnote “Example prices · ex VAT”

### 3.4 Footer (ink background, white text)
- Big white-and-yellow logo on the left, with nav on the right: Home · Products · Our family · Trade counter · Basket
- A rule, then the base line: “Private design preview. Products, brands, prices and imagery are illustrative.” plus an underlined “Back to top” link

### 3.5 Toast
A bottom pill (`div > span[svg + text] + button.text-link`) for “Added to basket · Undo” style messages, driven by `flash()`.

---

## 4. Home page (`/`)

### 4.1 Hero (`.wrap.lead > section.hero`)
A large **yellow (`--sun`) rounded panel**, about 550px tall at 914px.
- **Left (`.message`)**: a small byline “BB Electrical Wholesalers”, then h1 **“Just ask BB.”** (Fraunces), then the paragraph “One fitting or a full rewire? Our family’s here to help you find the right parts.”, then `.hero-links` holding **Shop the range** (`.btn.dark` with a grid icon, linking to `/products/`) and a **Quick order** quiet text button.
- **Right (`a.scene`)**: `flex-hero.webp`, a coiled black cable on yellow, bleeding to the panel edge. The **hotspot card** (`span.spot`) floats over it: a dark translucent pill containing “3-core flex cable”, the small line “5 m · Example £4.95 ex VAT”, and a yellow round “+” button. Clicking it adds FLX-5 to the basket.

### 4.2 Featured range slider (`section.showcase`)
A second yellow rounded panel with a soft radial highlight.
- Top row: the kicker “Featured range” on the left. On the right, `.paging` holds a ‹ round button, **4 dot indicators**, and a › round button.
- Body is in three columns:
  - `.stage-main`: Fraunces h2 (“Extractor fan”), a subtitle (“White axial fan”), and variant chips `.stage-options` (100 mm / 125 mm / 150 mm). The active chip is ink; the others are pale yellow.
  - `.stage-art`: the large product image (`fan.png`, transparent PNG with a drop shadow).
  - `.stage-specs`: a translucent white card with `dl` rows separated by thin lines (Brand: Merewell / Duct diameter: 100 mm (updates with the variant) / Product code: FAN-100 (updates)), then a big price **£19.95**, “Example · ex VAT”, and a full-width **View product** `.btn.dark`.
- Picking a variant updates the dimension, code and price live. The arrows and dots switch between 4 featured products (`showSlide()`). Suggested set: extractor-fan, three-core-flex, led-floodlight, smoke-alarm.

### 4.3 Category rail (see 3.3), which becomes sticky at this point.

### 4.4 Trade essentials (`main.wrap > section.essentials`)
- `.set-title`: h2 “Trade essentials” on the left; `.tabs.range-tabs` on the right as a mist pill group: **All products** (active = yellow), Electrical (lightning icon), Lighting (bulb icon), Security & fire (shield icon). These tabs filter the grid.
- `p.demo`: “Example products and prices · ex VAT”
- `.grid` of **product cards** (2 columns at 914px, 4 on desktop). The home page shows 4: FLX, FLD, SMA, LKN.
- `.more`: a centred **View all products** `.btn.outline`.

**Product card (`article.card`)**
```
a (to the PDP)
  .photo   rounded 18px, mist background, image object-fit:cover with object-position from product.detail
  .describe
    .make    "Field & Wire | FLX-5"
    h3       "3-core flex cable"
    p        "5 m · Black · 3 core"    (first choice + desc)
  .each
    strong   "£4.95"
    small    "ex VAT · per 5 m cut"     (unit: "each" or "per <unit>")
button.compare-btn.icon-button   (top-right over the photo, white circle)
button.add-btn.icon-button       (bottom-right, yellow "+", adds the first variant)
```

### 4.5 Family feature (`section.feature.family`, id `family`)
A two-column rounded panel. **Left**: `People.jpg` (a smiling Sikh man in a black polo at the counter) with the `Sweep_Yellow.svg` triple-stripe overlay at the bottom (`img.sweep`). **Right**: ink background with yellow Fraunces h2 **“From our family to your site.”**, then two white paragraphs:
- “Our Punjabi family started BB Electrical Wholesalers. If you’ve been to the counter, you’ll know our first question. “What’s the job?””
- “Whether you’re short of a clip or wiring a whole block of flats, we’ll go through your list with you.”
- **Visit the trade counter** `.btn.yellow`, linking to `#counter`

### 4.6 Counter feature (`section.feature.counter`, id `counter`)
A two-column panel. **Left**: `--paper` cream background with h2 **“See you at the counter.”** and 3 `<details>` accordions with a “+” on the right, rows separated by `--line`:
1. *What should I bring?* answered by “A part number, a photo or even a rough sketch is a good start. Bring any measurements and tell us how many you need.”
2. *Can I bring a list?* (write a short answer: yes, paper or on your phone, or save it from the basket as a job list)
3. *What if I know the codes?* (answer: use Quick order to paste codes and quantities)

Then a **Quick order** `.btn.dark` with a clipboard icon. **Right**: `Inside.jpg`, a warehouse interior with the yellow stripe graphic on the wall.

---

## 5. Product listing (`/products/`)
- h1 “Our products” (Fraunces) on the left; on the right, a mist search field “Filter by name or code” with a magnifier icon.
- Category tabs as on the home page (All products / Electrical / Lighting / Security & fire).
- Row of controls: **All brands ▾** select, **Featured ▾** sort select (Featured, Price low→high, Price high→low, Name A–Z), and a list/grid view toggle icon button.
- Meta row: “9 products” on the left, “Example products and prices · ex VAT” on the right.
- A grid of all 9 product cards (same card as 4.4).
- Support URL params: `?cat=electrical`, `?offer=offers|clearance`, `?brand=…`, `?q=…`. The rail links (Offers, Clearance, Shop by brand) point here.

---

## 6. Product detail (`/products/<id>/`)
- Breadcrumb: Home / Products / Electrical / 3-core flex cable
- Two columns:
  - **Left**: a large rounded image with a zoom (magnifier) button bottom-right that opens a lightbox; a **Compare** toggle sits above it.
  - **Right**:
    - `.make` “Field & Wire | FLX-5” (the SKU updates with the variant)
    - Fraunces h1 “3-core flex cable”, then “Black · 3 core”
    - Price row: **£4.95** big, “ex VAT · per 5 m cut” beside it, and on the far right in `--slate` “£5.94 inc VAT” (always shows the other tax mode)
    - Divider. A label using `product.ask` (“Cut length”), then option chips from `choices` (the active one is ink). Where `custom` exists, add an extra “Other length” chip that reveals a text input using `placeholder` (“e.g. 18 m”).
    - “Quantity” on the left and “Total £4.95 ex VAT” on the right; a stepper (− 1 +, where − is disabled at 1) and a big yellow **Add to basket** button with a cart icon.
    - Small note: “Example price. Ask the team to confirm stock and pricing.”
    - Tabs: **Overview** (`line`) / **Specifications** (a `spec` table) / **Counter tips** (`tip`)
- A related section: h2 from `product.check` (e.g. “Got the cable? And the clips?”), an “All products” link on the right, and 3 cards from `product.related`.
- A **“Can’t see the part?”** yellow rounded CTA band: Fraunces h2, “Tell us what you’re looking for. Even a rough description helps.”, and **+ Add my own item** `.btn.dark`, which opens the basket with the custom-item field focused.

---

## 7. Dialogs (native `<dialog>`, shared structure `.job-top` + `.job-body`)

The basket opens as a **right-side drawer**; the others are centred modals. All of them have a backdrop (an ink tint at about 40% with blur), close on Esc, and use `.icon-button.close`.

### 7.1 Your basket
- The header band is **yellow** with a Fraunces “Your basket” title and an ✕.
- “Example prices · ex VAT” (the `.demo` line)
- `ul` of line items: thumbnail (rounded), name, “20 mm · BND-20”, a trash icon, then the − qty + stepper, “£1.10 each” and the line total on the right.
- Totals card (mist): Subtotal ex VAT / VAT (20%) / **Goods total inc VAT** (bold).
- **Empty state**: h3 “What’s on the list?”, the line “Start with our range or paste in your product codes.”, a **Browse products** button and a **Quick order** link.
- A form with the label “Can’t find a part?”, an input “Describe it for the counter” and an **Add** button. This adds a free-text line with no price.
- “Job name *Optional*” input.
- Small note: “Your basket stays on this device. Save the list for the counter. No order or payment is taken.”
- Actions: **Save job list** (dark), **Print**, **Clear**. Clear swaps in a confirm row: “Remove the job name and all items?” with **Clear basket** and **Keep items**.
- **Print / Save** renders a hidden print-only block (logo img, h2 “Job list”, a `pre` with plain text from `asText()`), then runs `window.print()`. Save job list downloads a `.txt` of the same text.

### 7.2 Quick order
- “Paste a product code and quantity on each line. We’ll check them before you add anything.”
- A textarea labelled “Product codes and quantities”. Accept formats like `FLX-10 3`, `flx10 x3`, `LKN-16, 20`; matching ignores case and punctuation (`textKey()`).
- A **Try a sample list** link fills in an example.
- A live check list below shows ✓ matched rows (name, variant, qty, price) and ✗ unknown codes.
- `.confirm-order` holds a summary (“4 items · £xx.xx ex VAT”) and **Add to basket** (yellow, disabled until at least one valid row).

### 7.3 Compare products
- Side-by-side columns for up to 3 products: image, name, price, and every spec row from `spec` with brand/code.
- A select labelled “Add a product to compare”.
- The header Compare count badge stays in sync. The card compare buttons toggle (`toggleCompare()`).

### 7.4 Trade account
- h3 “Let’s talk about your next job.”, then “Working on several sites or buying for a team? Ask us about setting up an account. Bring your …”
- **Visit the counter** (dark) and **Try quick order** link
- Small note: “Account approval and trade pricing aren’t part of this preview.”

### 7.5 Sign in
A simple preview form with name/email (no real auth). After submitting, the header shows the name in `.userlabel`, stored locally.

### 7.6 Menu (mobile)
VAT toggle, Trade account, Quick order, Compare (count), Sign in, then links: All products, Our family (`/#family`), Trade counter (`/#counter`).

---

## 8. Data (`range.js`) — use exactly this

```js
const categories = {all:'All products', electrical:'Electrical', lighting:'Lighting', security:'Security & fire'};

// net prices are in PENCE, ex VAT, one per variant (index-aligned with choices & skus)
const products = [
 {id:'three-core-flex', name:'3-core flex cable', cat:'electrical', photo:'flex.webp', other:'flex-hero.webp',
  caption:'Black outer sheath', detail:'72% 22%', brand:'Field & Wire', code:'FLX', group:'Cable & flex', desc:'Black · 3 core',
  line:'Three-core flexible cable with a black outer sheath. Add the lengths you need and bring your cable specification to the counter.',
  spec:[['Cable type','Flexible'],['Number of cores','Three'],['Outer colour','Black']],
  ask:'Cut length', choices:['5 m','10 m','25 m','50 m'], unit:'cut', custom:'Other length', placeholder:'e.g. 18 m',
  tip:'Got several rooms on the go? List each cut separately so the team can check the lengths with you.',
  check:'Got the cable? And the clips?', related:['round-cable-clips','conduit-bend','brass-locknut'],
  net:[495,950,2250,4200], offer:'offers', skus:['FLX-5','FLX-10','FLX-25','FLX-50'],
  terms:'wire wiring cord 3 core three core electrical leads copper power reel roll'},

 {id:'led-floodlight', name:'LED floodlight', cat:'lighting', photo:'Light.jpg', caption:'Black with adjustable bracket', detail:'53% 46%',
  brand:'Asterby', code:'FLD', group:'Outdoor lighting', desc:'Black · Bracket mount',
  line:'A slim, rectangular LED floodlight with an adjustable bracket. Bring a photo of the space and we’ll help you compare sizes.',
  spec:[['Light source','LED'],['Housing finish','Black'],['Mount','Adjustable bracket']],
  ask:'Wattage', choices:['10 W','20 W','30 W','50 W'], unit:'light', custom:'Other power', placeholder:'e.g. 40 W',
  tip:'Bring a photo of the area and any model number on the old light. We’ll check the output, dimensions and rating for the job.',
  check:'What else is on the lighting list?', related:['filament-bulb','round-cable-clips','three-core-flex'],
  net:[1250,1800,2450,3250], offer:'offers', skus:['FLD-10','FLD-20','FLD-30','FLD-50'],
  terms:'flood light floodlights outside security light garden worklight lamp black fitting'},

 {id:'smoke-alarm', name:'Smoke alarm', cat:'security', photo:'Alarm.jpg', caption:'White with a central test button', detail:'48% 64%',
  brand:'Clearstead', code:'SMA', group:'Fire detection', desc:'White · Test button',
  line:'A low-profile white smoke alarm with a central test button. Choose a single unit or a twin pack.',
  spec:[['Product type','Smoke alarm'],['Shape','Round'],['Case colour','White']],
  ask:'Pack size', choices:['Single','Twin pack'], unit:'alarm',
  tip:'If it’s a replacement, bring the model number or a clear photo of the label. For a new job, bring the alarm schedule from the project.',
  check:'Anything else for this address?', related:['turret-camera','led-floodlight','filament-bulb'],
  net:[1495,2695], skus:['SMA-1','SMA-2'], terms:'fire alarms detection detector safety sensor circular smoke alarms'},

 {id:'brass-locknut', name:'Brass locknut', cat:'electrical', photo:'Nut.jpg', caption:'Hexagonal, threaded brass', detail:'63% 50%',
  brand:'Field & Wire', code:'LKN', group:'Fixings', desc:'Brass · Hexagonal',
  line:'A threaded brass locknut for a cable gland or fitting. Add the thread size from your parts list or bring a sample.',
  spec:[['Material','Brass'],['Shape','Hexagonal'],['Part type','Threaded locknut']],
  ask:'Thread needed', choices:['M16','M20','M25','M32'], unit:'locknut', custom:'Other size', placeholder:'e.g. M40',
  tip:'A thread size is more useful than the spanner size. If the packaging is still around, take a photo of the label.',
  check:'Got the rest of the fittings?', related:['conduit-bend','round-cable-clips','three-core-flex'],
  net:[45,55,75,95], offer:'clearance', skus:['LKN-16','LKN-20','LKN-25','LKN-32']},

 {id:'round-cable-clips', name:'Round cable clips', cat:'electrical', photo:'Clip.jpg', caption:'Black nail-in clips', detail:'69% 22%',
  brand:'Field & Wire', code:'CLP', group:'Fixings', desc:'Black · Pack of 100',
  line:'Black nail-in clips for round cable, supplied in packs of 100. Choose the size that matches your cable specification.',
  spec:[['Colour','Black'],['Profile','Round'],['Fixing style','Nail-in']],
  ask:'Clip size', choices:['6 mm','8 mm','10 mm','12 mm'], unit:'pack of 100', custom:'Other size', placeholder:'e.g. 16 mm',
  tip:'Bring a short offcut or the outside diameter from the cable data sheet. We can check the clip size together.',
  check:'How much cable do you need?', related:['three-core-flex','brass-locknut','conduit-bend'],
  net:[210,245,285,325], offer:'offers', skus:['CLP-6','CLP-8','CLP-10','CLP-12']},

 {id:'conduit-bend', name:'Conduit bend', cat:'electrical', photo:'Bend.jpg', caption:'White, 90° bend', detail:'55% 40%',
  brand:'Field & Wire', code:'BND', group:'Conduit', desc:'White · 90°',
  line:'A white 90° bend for a change of direction in a conduit run. Add your conduit size or bring in a matching piece.',
  spec:[['Colour','White'],['Bend angle','90°'],['Product type','Conduit fitting']],
  ask:'Conduit size', choices:['20 mm','25 mm','32 mm'], unit:'bend', custom:'Other size', placeholder:'e.g. 16 mm',
  tip:'Have a quick look at the markings on your conduit. A photo of the size and system name makes matching the bend easier.',
  check:'What goes with the bend?', related:['brass-locknut','three-core-flex','round-cable-clips'],
  net:[110,135,195], offer:'clearance', skus:['BND-20','BND-25','BND-32']},

 {id:'filament-bulb', name:'LED filament bulb', cat:'lighting', photo:'filament.webp', caption:'Clear glass, screw cap', detail:'56% 35%',
  brand:'Asterby', code:'BLB', group:'Lamps & bulbs', desc:'Clear glass · Screw cap',
  line:'A clear glass LED bulb with visible filaments and a screw cap. Bring the old bulb or a photo for a closer match.',
  spec:[['Light source','LED filament'],['Glass','Clear'],['Cap type','Screw']],
  ask:'Light preference', choices:['Warm white','Cool white'], unit:'bulb',
  tip:'The code on the old bulb helps us match the cap and brightness. Let us know if the fitting has a dimmer.',
  check:'Any other lights on the list?', related:['led-floodlight','three-core-flex','round-cable-clips'],
  net:[375,375], skus:['BLB-WW','BLB-CW']},

 {id:'turret-camera', name:'Turret camera', cat:'security', photo:'turret.webp', caption:'White with round base', detail:'32% 48%',
  brand:'Clearstead', code:'CAM', group:'CCTV', desc:'White · Turret housing',
  line:'A compact CCTV camera with a white turret housing. Tell the team if you’re matching an existing system or planning a new one.',
  spec:[['Product type','CCTV camera'],['Body style','Turret'],['Housing colour','White']],
  ask:'Resolution', choices:['2 MP','4 MP'], unit:'camera',
  tip:'Bring the model number of your existing recorder or your project specification so the team can check compatibility.',
  check:'Anything else for this job?', related:['led-floodlight','smoke-alarm','conduit-bend'],
  net:[5450,7250], skus:['CAM-2','CAM-4']},

 {id:'extractor-fan', name:'Extractor fan', cat:'electrical', photo:'fan.png', caption:'White axial fan', detail:'48% 51%',
  brand:'Merewell', code:'FAN', group:'Ventilation', desc:'White · Axial',
  line:'A compact white extractor fan with a square front grille. Choose the duct diameter to match your project specification.',
  spec:[['Fan type','Axial'],['Front grille','White'],['Mount','Wall']],
  ask:'Duct diameter', choices:['100 mm','125 mm','150 mm'], unit:'fan',
  tip:'Replacing an existing fan? Bring the model number and the duct measurement. We can check the options with you at the counter.',
  check:'What else is on the list?', related:['three-core-flex','round-cable-clips','led-floodlight'],
  net:[1995,2495,3150], skus:['FAN-100','FAN-125','FAN-150']}
];
```

Note: the reference's `terms` keywords for the smoke alarm, flex and floodlight are shown above. For the others, write similar search synonyms (e.g. "nut gland fitting", "clip cable fixing", "conduit elbow 90", "bulb lamp e27 filament", "cctv camera security").

**Helpers:**
- `money(pence)` gives `£4.95` (en-GB, 2 decimals)
- `withVAT(p) = Math.round(p * 1.2)`, at a 20% VAT rate
- `vatText` renders `<span data-tax>ex VAT</span>`, and every `[data-tax]` span updates when the toggle changes
- `lookup(code)` finds a product and variant index by normalised SKU
- Unit label: `unit === 'cut'` gives "per 5 m cut" (built from the choice); 'pack of 100' gives "per pack of 100"; everything else gives "each"

---

## 9. Behaviour (`counter.js`)

| Function | What it does |
|---|---|
| `read()` / `save()` | JSON in `localStorage` under the keys `bb.basket`, `bb.tax`, `bb.compare`, `bb.job`, `bb.user` |
| `repaint()` / `taxLabel()` | Switch every price on the page between ex and inc VAT; persist the choice; set the active state on both toggles (header and menu) |
| `put(id, variantIdx, qty, custom?)` | Add or merge a line, then `persist()`, `tally()`, `flash('Added …', Undo)` |
| `tally()` | Update the basket count badge (sum of qty) |
| `basket()` / `totals()` | Render the drawer lines and subtotal, VAT and inc-VAT total |
| `asText()` | Plain-text job list for printing and saving |
| `checkQuick()` | Parse the quick order textarea and render matches |
| `toggleCompare()` / `comparePanel()` | Up to 3 items; update `.comp-count` |
| `accountPanel()` | Trade account dialog |
| `modal(name)` | Open a `<dialog>` with focus trap, Esc to close and a click on the backdrop to close |
| `menu()` / `closeMenu()` | Mega-menu open/close with hover or click, Esc, and outside click |
| `showSlide(n)` / `variant()` | Featured slider and live variant swap |
| `renderRange()` / `updatePrice()` | Listing grid filter and sort; PDP price, total and SKU update |
| `suggestRange()` | Header search suggestions (top 5; Enter goes to `/products/?q=`) |
| `dockState()` | Adds a class when the header or rail is stuck, for the frosted look and shadow |
| `restore()` | Re-hydrate state on load |

Seed the basket with 1 item on the first visit only if a Stitch screen shows it (the reference shows a badge of “1”). Otherwise start empty.

---

## 10. Responsive behaviour

Breakpoints used in the reference: **1650+, 1230, 1130, 990, 835, 740, 680, 385/345**, plus a short-height rule (`max-height:545px and min-width:681px`).
- **≥1130**: full header with account tools; product grid of 4; hero 2 columns.
- **≤1130**: account tools hide (they live in Menu); the hamburger shows.
- **≤990**: product grid of 2; showcase specs card narrows.
- **≤835**: feature panels stack (image on top); showcase becomes 1 column (title, image, specs).
- **≤680**: the header search drops to a second row or turns into an icon; the hero stacks (text, then image); the rail scrolls horizontally with no visible scrollbar; the basket drawer goes full-width as a bottom sheet; PDP columns stack.
- **≤385**: tighter padding; the “Basket” label is hidden and only the icon and badge show.

---

## 10A. Mobile layout in detail (measured at a 390px viewport)

At 390px wide, the page content area is **358px** (16px side padding). Every big rounded panel uses a radius of about **22px**. Build mobile-first if that's easier, but the result must match these measurements.

### Header (sticky, 120px tall, two rows)
`.bar` becomes a CSS grid: `grid-template-columns: auto auto auto auto` (≈116 / 116 / 68 / 31px), with padding of about 10px top and bottom.
- **Row 1:** logo (113×28) · VAT toggle (`.tax`, 116×41, radius 12px, 3px inner padding; buttons at about 12px text) · basket button (68×40, radius 13.5px, **cart icon and yellow count badge only; the "Basket" text is hidden**) · hamburger (31px, aria-label "Open menu").
- **Row 2:** full-width search pill (358×44, radius 14px, padding 3px) with the yellow search button on the right.
- `.account-tools` is `display:none`. Those items live in the Menu dialog.

### Category rail (sticky under the header)
- 358×55, mist background, radius 19px, padding `6px 20px 6px 6px`.
- Scrolls horizontally with no visible scrollbar; items are cut off at the right edge ("Secu…"), which signals that it scrolls. "All categories" stays as the first, ink-coloured pill.

### Home: hero
- Single column, 358×542, radius 22px. **Text comes first:** `.message` has padding of about `31px 21px 0`, byline, h1 **"Just ask BB." at about 50px** (bigger than at tablet width, because it gets the full width), paragraph, then **Shop the range** (dark) and **Quick order** side by side.
- **Image below** (`.scene`, 358×269): the cable coil fills the bottom of the panel and is cropped at the bottom.
- The hotspot pill (`.spot`, 225×56, radius 15px, text about 13.4px/550) sits bottom-right over the image with its yellow "+".

### Home: featured range slider
- One column, 358×544. Top row: "Featured range" on the left, with ‹ • • • • › on the right.
- Product image centred under it, then the h2 (**about 35px**, "Extractor fan"), the subtitle, and the 3 variant chips in a row.
- The specs card turns into a **horizontal strip**: the `dl` is `display:flex` with 3 columns (Brand / Duct diameter / Product code) side by side. Below that, a row with the price **£19.95** + "Example · ex VAT" on the left and **View product** (dark) on the right.

### Home: Trade essentials
- h2 at about **32.5px**, on its own line. The tabs (`.range-tabs`, 358×49, radius 14.5px) go full width underneath and scroll horizontally ("Security & fire" gets cut off).
- **Product grid: 2 columns** (`171px 171px`, gap about 16px).
- Card at mobile size: h3 17.4px/650, price 22.9px/700, **"+" add button 34×34** (radius 11.5px, absolutely positioned bottom-right of the card), and the compare button as a white circle at the photo's top-right. Brand/code line about 11px.
- **View all products** outline button, centred.

### Home: family and counter features
- Both stack: **image on top** (`.feature-image` 358×250), text block below. Panel 358×682 for the family section.
- h2 at about **38.7px**, wrapping onto 2 lines ("From our family / to your site.").
- On the counter section the image crop moves to the storefront part of `Inside.jpg` (the "BB Electrical Wholesalers" sign and counter); set the `object-position` so that part shows.
- The accordion rows and the **Quick order** button sit in the cream block below the image.

### Footer
- Logo 224×56, then the nav **wraps** onto 2 lines (Home · Products · Our family · Trade counter / Basket) at about 17px.
- The disclaimer wraps to 2 lines. "Back to top" goes below it.

### Products listing (`/products/`)
- h1 "Our products" at full width, then the **filter field on its own full-width row** below it ("Filter by name or code").
- The category tabs scroll horizontally.
- One row holding **All brands ▾**, **Featured ▾** and the view toggle icon.
- Meta row: "9 products" on the left, "Example products and prices · ex VAT" on the right (small).
- 2-column card grid.

### Product page (`/products/<id>/`)
- Breadcrumb **drops "Home"**: Products / Electrical / 3-core flex cable.
- Main image at full width (rounded), zoom button bottom-right.
- **A thumbnail strip appears under the image** (about 3 small rounded thumbs, the active one with an ink outline), with a **Compare** pill button on the right of the same row. Thumbnails come from `photo` and `other`.
- Then the stacked info: brand | code, h1, desc, price row ("£4.95 ex VAT · per 5 m cut" with "£5.94 inc VAT" on the right), option chips, then "Quantity" and "Total …" on one row, then the stepper and **Add to basket** (yellow, fills the remaining width) side by side.
- The tabs (Overview / Specifications / Counter tips) become a full-width segmented control with 3 equal parts; the active one is white on mist.
- Related: h2 on 2 lines ("Got the cable? / And the clips?") with "All products" on the right, then a **2-column grid** (the 3rd card wraps to the next row).
- The "Can't see the part?" yellow band stacks: heading, text, then **+ Add my own item** full-width-ish dark button.

### Dialogs on mobile
- **Basket:** a **full-screen sheet** (100vw × 100dvh) with the yellow header band ("Your basket" in Fraunces, about 30px, ✕ on the right). The rest of the layout is the same as desktop; the totals card is full width; the "Can't find a part?" input and **Add** button share a row; the Job name placeholder is "e.g. Flat 14, first fix". Keep the action buttons (Save / Print / Clear) at the bottom; they can be sticky.
- **Menu:** a **centred card modal** (about 330px wide, radius about 20px) with a **yellow header** ("Menu" in Fraunces + ✕) over a dimmed, blurred page. The body is a **2-column grid**:
  - Trade account (briefcase icon) | VAT toggle (Inc VAT / Ex VAT)
  - Quick order (clipboard icon) | Compare (columns icon)
  - Sign in (user icon) | All products
  - Our family | Trade counter
  Rows are separated by thin `--line` dividers.
- **All categories mega-menu:** a full-width drop-down card under the rail, in **one stacked column**: an ✕ at the top-right; "Categories" heading; the categories as a **row of chips** (Electrical active in yellow, Lighting, Security & fire); "All products"; "Shop Electrical"; a divider; the "Popular products" list (thumbnail, name, "5 m · FLX-5", price on the right).
- **Quick order, Compare, Trade account, Sign in:** full-screen sheets in the same pattern as the basket (yellow header band, scrolling body).

### Mobile behaviours
- The header and the rail both stay stuck to the top while scrolling (120 + about 67px). Set `scroll-padding-top` to match so anchor links (`#family`, `#counter`) aren't hidden behind them.
- Horizontal scrollers (the rail, range tabs and PDP thumbnails) use `overflow-x:auto; scrollbar-width:none; scroll-snap-type:x proximity`.
- All tap targets are at least 34px (the add buttons); aim for 40px+ elsewhere.
- Use `100dvh` for the full-screen sheets so mobile browser bars don't cut them off. Lock body scroll while a dialog is open.
- The short-landscape rule (`max-height:490px and max-width:680px`) shrinks the hero so the buttons stay above the fold.

---

## 11. Accessibility and quality bar
- Real `<button>` and `<a>` elements; `aria-label`s on icon buttons (e.g. “Add Round cable clips, 6 mm to basket”, “Compare Brass locknut”, “Increase quantity”).
- `aria-pressed` on VAT and tab toggles; `aria-current` on the active breadcrumb.
- Visible focus rings (a 2px ink outline with offset).
- `img` alt text taken from product captions.
- A print stylesheet that shows only the job list.
- Lighthouse a11y ≥ 95; no console errors.

---

## 12. Acceptance checklist
- [ ] Home, listing and all 9 PDPs render and match the Stitch screens at 1440, 914 and 390 widths
- [ ] At 390px: the 2-row header, a rail that scrolls sideways, a hero with text above the image, 2-column cards, stacked feature panels, a full-screen basket sheet, a 2-column Menu card and the PDP thumbnail strip all match section 10A
- [ ] No horizontal page scroll at 360px or 390px (only the rail and tabs scroll sideways)
- [ ] The VAT toggle flips every price on every page and persists across reloads
- [ ] Add to basket from the card “+”, the hero hotspot, the PDP and quick order; quantities merge
- [ ] Basket drawer totals: Subtotal, VAT 20% and Goods total are correct to the penny
- [ ] Custom “Can’t find a part?” lines appear without prices
- [ ] Clear has a confirm step; Print and Save output the job list
- [ ] Compare works with up to 3 items and the badge stays in sync
- [ ] The featured slider (4 slides) and variant chips update the code and price
- [ ] Listing filters (category, brand, offer, search) and sort work; URL params are respected
- [ ] The mega-menu, all dialogs and the mobile menu are keyboard-operable and close on Esc
- [ ] The footer disclaimer is present: “Private design preview. Products, brands, prices and imagery are illustrative.”
