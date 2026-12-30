# Missing assets

The build spec ([BBEW_build_spec_for_Claude_Code.md](BBEW_build_spec_for_Claude_Code.md),
section 1) names these files. None of them are in the project, and the reference site
can't be reached (it asks for a sign-in), so the pages show a neutral placeholder in the
same frame: the panel colour with an icon, described for screen readers as the photo
would be.

When a file arrives, put it in `public/images/` and replace the placeholder where it is
used. Product photos are drawn in one place, `src/components/shop/ProductArt.js`
(switch it to `next/image`); page photos use `ImagePlaceholder`.

| File (spec name) | What it shows | Used in | Frame |
| ---------------- | ------------- | ------- | ----- |
| `Logo.svg` | The yellow triple-stroke B with "BBEW" in ink, 575 × 144 | Header, footer (white and yellow version) | Today: `public/images/brand/bbew-logo.png`, black, 192 × 76 |
| `Sweep_Yellow.svg` | Triple yellow stripe | Over the family photo (home) | Not drawn yet |
| `flex-hero.webp` | Coiled black cable on yellow | Home hero, right half | Fills the half; about 720 × 544 at 1440 |
| `People.jpg` | A smiling Sikh man in a black polo at the counter | Home, "From our family to your site." | Half the panel; 544px tall from `md` |
| `Inside.jpg` | Warehouse interior with the yellow stripes on the wall | Home, "See you at the counter." | Half the panel; 544px tall from `md` |
| `flex.webp` | 3-core flex cable | Product card and page | Square; focus 72% 22% |
| `Light.jpg` | LED floodlight | Product card and page | Square; focus 53% 46% |
| `Alarm.jpg` | Smoke alarm | Product card and page | Square; focus 48% 64% |
| `Nut.jpg` | Brass locknut | Product card and page | Square; focus 63% 50% |
| `Clip.jpg` | Round cable clips | Product card and page | Square; focus 69% 22% |
| `Bend.jpg` | Conduit bend | Product card and page | Square; focus 55% 40% |
| `filament.webp` | LED filament bulb | Product card and page | Square; focus 56% 35% |
| `turret.webp` | Turret camera | Product card and page | Square; focus 32% 48% |
| `fan.png` | Extractor fan, transparent with a drop shadow | Product card and page, featured range | Square |

"Focus" is the spec's `object-position` for each photo, to keep in the crop.
