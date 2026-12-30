import Link from 'next/link';

import { ArrowBackIcon, CheckCircleIcon } from '@/components/icons';
import { Logo } from '@/components/layout/Logo';
import { StaggerGroup, StaggerItem, TextReveal } from '@/components/ui/MotionPrimitives';
import { cn } from '@/lib/cn';

/**
 * Two-column auth & onboarding layout matching bbew_customer_authentication_* and
 * bbew_trade_sign_in_6_step_onboarding_* designs.
 */
export function AuthShell({
  tone = 'ink',
  kicker,
  headline,
  description,
  bullets = [],
  backHref = '/',
  backLabel = 'Back to shop',
  children,
}) {
  const isYellow = tone === 'primary';
  return (
    <main id="main" className="mx-auto w-full max-w-page px-page py-6 sm:py-10">
      <div className="mb-4">
        <Link href={backHref} className="pressable inline-flex min-h-11 items-center gap-2 text-body font-strong text-muted hover:text-fg">
          <ArrowBackIcon className="size-4" />
          {backLabel}
        </Link>
      </div>

      <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
        <section
          data-theme={isYellow ? 'light' : undefined}
          className={cn(
            'animate-appear flex flex-col justify-between rounded-3xl p-6 sm:p-10 lg:col-span-5',
            isYellow ? 'bg-primary text-on-primary' : 'bg-ink text-on-ink',
          )}
        >
          <div>
            <Logo tone={isYellow ? 'dark' : 'light'} className="h-9" />
            <TextReveal delay={0.05}>
              {kicker ? (
                <p className={cn('mt-8 text-caption font-strong uppercase tracking-wider', isYellow ? 'text-on-primary/75' : 'text-primary')}>
                  {kicker}
                </p>
              ) : null}
              <h1 className={cn('mt-2 text-h1-product', isYellow ? 'text-on-primary' : 'text-on-ink')}>
                {headline}
              </h1>
              {description ? (
                <p className={cn('mt-4 text-body', isYellow ? 'text-on-primary/85' : 'text-on-ink/80')}>
                  {description}
                </p>
              ) : null}
            </TextReveal>
          </div>

          {bullets.length > 0 ? (
            <div
              className={cn(
                'mt-8 rounded-2xl border p-4 shadow-glass sm:p-5',
                isYellow
                  ? 'glass-soft border-glass-border text-on-primary'
                  : 'glass-ink border-glass-border text-on-ink',
              )}
            >
              <StaggerGroup className="space-y-3">
                {bullets.map((b) => (
                  <StaggerItem key={b}>
                    <div className="flex items-start gap-2.5 text-body font-medium">
                      <CheckCircleIcon className={cn('mt-0.5 size-4.5 shrink-0', isYellow ? 'text-on-primary' : 'text-primary')} />
                      <span>{b}</span>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerGroup>
            </div>
          ) : null}
        </section>

        <section className="animate-appear rounded-3xl border border-border bg-surface p-6 shadow-card sm:p-10 lg:col-span-7">
          {children}
        </section>
      </div>
    </main>
  );
}
