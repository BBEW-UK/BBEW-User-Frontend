import Link from 'next/link';

import { ContentPasteIcon, GroupIcon, StorefrontIcon, WarehouseIcon } from '@/components/icons';
import { OpenDialogButton } from '@/components/layout/OpenDialogButton';
import { buttonClass } from '@/components/ui/button';
import { Disclosure } from '@/components/ui/Disclosure';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';

/**
 * Our family (build spec 4.5): the counter photo (People.jpg, not in the project yet) and
 * the family's story on ink, with a link to the trade counter section.
 */
export function FamilyFeature() {
  return (
    <section id="family" aria-labelledby="family-title" className="mx-auto max-w-page px-page pt-section">
      <div className="grid animate-appear overflow-hidden rounded-3xl md:grid-cols-2">
        <ImagePlaceholder
          icon={GroupIcon}
          label="A member of the BB family smiling at the trade counter"
          className="min-h-72 bg-panel-warm text-fg md:min-h-hero"
        />
        <div className="flex flex-col justify-center gap-5 bg-ink p-8 text-on-ink sm:p-12">
          <h2 id="family-title" className="text-h2 text-primary">
            From our family to your site.
          </h2>
          <p className="text-body">
            Our Punjabi family started BB Electrical Wholesalers. If you’ve been to the counter, you’ll know our
            first question. “What’s the job?”
          </p>
          <p className="text-body">
            Whether you’re short of a clip or wiring a whole block of flats, we’ll go through your list with you.
          </p>
          <Link href="#counter" className={buttonClass({ variant: 'yellow', className: 'self-start' })}>
            <StorefrontIcon />
            Visit the trade counter
          </Link>
        </div>
      </div>
    </section>
  );
}

const QUESTIONS = [
  {
    q: 'What should I bring?',
    a: 'A part number, a photo or even a rough sketch is a good start. Bring any measurements and tell us how many you need.',
  },
  {
    q: 'Can I bring a list?',
    a: 'Yes, on paper or on your phone. You can also save your basket as a job list and bring that with you.',
  },
  {
    q: 'What if I know the codes?',
    a: 'Use Quick order. Paste the codes and quantities, check them, and add them all to your basket in one go.',
  },
];

/**
 * See you at the counter (build spec 4.6): three questions as accordions (they open and
 * close with a height animation) and Quick
 * order, beside the warehouse photo (Inside.jpg, not in the project yet).
 */
export function CounterFeature() {
  return (
    <section id="counter" aria-labelledby="counter-title" className="mx-auto max-w-page px-page pt-section">
      <div className="grid animate-appear overflow-hidden rounded-3xl md:grid-cols-2">
        <div className="flex flex-col justify-center bg-panel-warm p-8 sm:p-12">
          <h2 id="counter-title" className="text-h2">
            See you at the counter.
          </h2>
          <div className="mt-6 divide-y divide-border border-y border-border">
            {QUESTIONS.map(({ q, a }) => (
              <Disclosure key={q} title={q}>
                {a}
              </Disclosure>
            ))}
          </div>
          <OpenDialogButton dialog="quick" className={buttonClass({ variant: 'dark', className: 'mt-8 self-start' })}>
            <ContentPasteIcon />
            Quick order
          </OpenDialogButton>
        </div>
        <ImagePlaceholder
          icon={WarehouseIcon}
          label="Inside the BB Electrical Wholesalers warehouse, with the yellow stripes on the wall"
          className="order-first min-h-72 bg-panel text-fg md:order-none md:min-h-hero"
        />
      </div>
    </section>
  );
}
