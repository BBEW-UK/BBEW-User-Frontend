import Link from 'next/link';

import { ArrowUpwardIcon, CallIcon } from '@/components/icons';
import { IS_MOCK } from '@/lib/config';
import { PHONE } from '@/lib/site';

import { Logo } from './Logo';
import { OpenDialogButton } from './OpenDialogButton';

/**
 * Footer (build spec 3.4): the logo, the site links, a rule, then the base line with
 * Call and "Back to top" (with icons). In mock mode the base line says the catalogue is
 * illustrative.
 */
export function SiteFooter() {
  const link =
    'pressable inline-flex min-h-11 items-center gap-1.5 text-button text-on-ink underline-offset-4 decoration-1 hover:underline [&_svg]:size-5';
  return (
    <footer className="mt-section bg-ink text-on-ink">
      <div className="mx-auto max-w-page px-page py-12 lg:py-16">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Logo tone="light" className="h-16 lg:h-20" />
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-1">
              <li>
                <Link href="/" className={link}>
                  Home
                </Link>
              </li>
              <li>
                <Link href="/products" className={link}>
                  Products
                </Link>
              </li>
              <li>
                <Link href="/#family" className={link}>
                  Our family
                </Link>
              </li>
              <li>
                <Link href="/#counter" className={link}>
                  Trade counter
                </Link>
              </li>
              <li>
                <OpenDialogButton dialog="basket" className={link}>
                  Basket
                </OpenDialogButton>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-8 grid gap-8 border-t border-on-ink/15 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-caption font-strong uppercase tracking-wider text-primary">Shop</p>
            <ul className="mt-2 space-y-0.5 text-body">
              <li><Link href="/products" className={link}>All products</Link></li>
              <li><Link href="/brands" className={link}>Brands</Link></li>
              <li><Link href="/offers" className={link}>Offers &amp; clearance</Link></li>
              <li><Link href="/quick-order" className={link}>Quick order</Link></li>
              <li><Link href="/bulk-order" className={link}>Bulk order</Link></li>
              <li><Link href="/compare" className={link}>Compare</Link></li>
            </ul>
          </div>
          <div>
            <p className="text-caption font-strong uppercase tracking-wider text-primary">Account &amp; Trade</p>
            <ul className="mt-2 space-y-0.5 text-body">
              <li><Link href="/sign-in" className={link}>Sign in / Register</Link></li>
              <li><Link href="/account" className={link}>Customer account</Link></li>
              <li><Link href="/trade" className={link}>Trade portal</Link></li>
              <li><Link href="/trade/apply" className={link}>Apply for trade</Link></li>
              <li><Link href="/order-lookup" className={link}>Track guest order</Link></li>
            </ul>
          </div>
          <div>
            <p className="text-caption font-strong uppercase tracking-wider text-primary">Help &amp; Guides</p>
            <ul className="mt-2 space-y-0.5 text-body">
              <li><Link href="/about" className={link}>About us</Link></li>
              <li><Link href="/contact" className={link}>Contact us</Link></li>
              <li><Link href="/help" className={link}>Help centre</Link></li>
              <li><Link href="/help/faq" className={link}>FAQs</Link></li>
              <li><Link href="/blog" className={link}>Blog &amp; news</Link></li>
            </ul>
          </div>
          <div>
            <p className="text-caption font-strong uppercase tracking-wider text-primary">Policies</p>
            <ul className="mt-2 space-y-0.5 text-body">
              <li><Link href="/delivery" className={link}>Delivery info</Link></li>
              <li><Link href="/returns-policy" className={link}>Returns policy</Link></li>
              <li><Link href="/terms" className={link}>Terms &amp; conditions</Link></li>
              <li><Link href="/privacy" className={link}>Privacy policy</Link></li>
              <li><Link href="/cookies" className={link}>Cookie preferences</Link></li>
            </ul>
          </div>
        </div>

        <hr className="my-8 border-on-ink/15" />

        <div className="flex flex-col gap-3 text-body font-text text-on-ink/75 sm:flex-row sm:items-center sm:justify-between">
          <p>
            {IS_MOCK
              ? 'Private design preview. Products, brands, prices and imagery are illustrative.'
              : 'BB Electrical Wholesalers, Birmingham.'}
          </p>
          <div className="flex flex-wrap items-center gap-x-6">
            <a href={PHONE.href} className={link}>
              <CallIcon className="text-primary" />
              Call {PHONE.display}
            </a>
            <a href="#top" className={link}>
              <ArrowUpwardIcon />
              Back to top
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
