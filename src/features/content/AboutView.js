import Link from 'next/link';

import { ArrowForwardIcon, ShieldIcon, StorefrontIcon, TruckIcon, WorkIcon } from '@/components/icons';
import { Breadcrumbs, PageContainer, SectionCard } from '@/components/shop/PageShell';
import { buttonClass } from '@/components/ui/button';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';
import { Magnetic } from '@/components/ui/Magnetic';
import { AnimatedIcon, StaggerGroup, StaggerItem, TextReveal } from '@/components/ui/MotionPrimitives';

const PILLARS = [
  { icon: StorefrontIcon, title: 'Family-run counter', body: 'Practical electrical advice from a team who asks “What’s the job?” before picking a box off the shelf.' },
  { icon: WorkIcon, title: 'Built for trade & retail', body: 'Clear Excl. VAT and Incl. VAT pricing, fast SKU ordering, saved job lists and approved Trade accounts.' },
  { icon: TruckIcon, title: 'Counter or UK delivery', body: 'Pick up stocked parts in Birmingham or arrange UK mainland courier delivery to your home or site.' },
  { icon: ShieldIcon, title: 'Trusted standards', body: 'Honest specifications, BS 7671 guidance notes and manufacturer documentation where supplied.' },
];

/** Screen 001: About us — styled with Home Hero motion, Magnetic CTA & glass-ink pill. */
export function AboutView() {
  return (
    <PageContainer>
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'About us' }]} />

      <div className="animate-appear grid gap-6 rounded-3xl bg-ink p-6 text-on-ink sm:p-10 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <TextReveal>
            <p className="text-caption font-strong uppercase tracking-wider text-primary">BB Electrical Wholesalers</p>
            <h1 className="mt-3 text-h1-catalogue text-on-ink">Precision electrical supply for the UK.</h1>
          </TextReveal>
          <TextReveal delay={0.08}>
            <p className="mt-4 max-w-prose text-body text-on-ink/80">
              Our Punjabi family started BB Electrical Wholesalers to give local electricians, contractors and homeowners a straightforward counter with honest advice and dependable stock.
            </p>
          </TextReveal>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Magnetic>
              <Link href="/products" className={buttonClass({ variant: 'yellow' })}>
                Explore our range
                <ArrowForwardIcon />
              </Link>
            </Magnetic>
            <Link href="/contact" className={buttonClass({ variant: 'outline', className: 'border-on-ink/30 bg-transparent text-on-ink hover:bg-on-ink/10' })}>
              Contact the team
            </Link>
          </div>
        </div>
        <div className="relative lg:col-span-5">
          <ImagePlaceholder icon={StorefrontIcon} label="BBEW trade counter" className="aspect-[4/3] w-full rounded-2xl bg-on-ink/10 text-primary" />
          <div className="glass-ink absolute right-4 bottom-4 left-4 rounded-full border border-glass-border px-4 py-2 text-caption font-strong text-on-ink shadow-pop sm:left-auto">
            Serving Birmingham trade &amp; retail
          </div>
        </div>
      </div>

      <StaggerGroup className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {PILLARS.map(({ icon: Icon, title, body }) => (
          <StaggerItem key={title}>
            <SectionCard className="h-full">
              <AnimatedIcon className="size-11 rounded-xl bg-primary-soft text-primary-ink">
                <Icon className="size-5" />
              </AnimatedIcon>
              <h2 className="mt-4 font-sans text-h4 text-fg">{title}</h2>
              <p className="mt-1.5 text-body font-text text-muted">{body}</p>
            </SectionCard>
          </StaggerItem>
        ))}
      </StaggerGroup>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <SectionCard title="From our family to your site">
          <p className="text-body text-muted">
            Whether you are short of a brass locknut mid-job or specifying a full commercial fit-out, bring a list, part code or photo to the counter. We double-check sizes, threads and compatibility so you get it right first time.
          </p>
        </SectionCard>
        <SectionCard title="Ready to work together?">
          <p className="text-body text-muted">
            Apply for a Trade account for tiered pricing, PO references and multi-site deliveries, or call our counter team directly.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link href="/trade/apply" className={buttonClass({ variant: 'dark', size: 'sm' })}>Apply for trade account</Link>
            <Link href="/brands" className={buttonClass({ variant: 'outline', size: 'sm' })}>Browse brands</Link>
          </div>
        </SectionCard>
      </div>
    </PageContainer>
  );
}
