'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

import {
  ArrowForwardIcon,
  CheckCircleIcon,
  KeyIcon,
  MailIcon,
  PersonIcon,
  ShieldIcon,
  WorkIcon,
} from '@/components/icons';
import { AuthShell } from '@/components/layout/AuthShell';
import { Field, PreviewBanner, inputClass } from '@/components/shop/PageShell';
import { buttonClass } from '@/components/ui/button';
import { SlidePanels } from '@/components/ui/SlidePanels';
import { Tabs } from '@/components/ui/Tabs';

const MODES = [
  { id: 'signin', label: 'Sign in' },
  { id: 'register', label: 'Register' },
  { id: 'verify', label: 'Verify email' },
  { id: 'forgot', label: 'Forgot password' },
  { id: 'reset', label: 'Reset password' },
  { id: 'mfa', label: 'MFA check' },
];

/**
 * Customer authentication hub (bbew_customer_authentication_account_hub_desktop_1440px /
 * mobile_390px). Preview UI only: never writes tokens or passwords to browser storage.
 */
export function AuthView({ initialMode = 'signin' }) {
  const router = useRouter();
  const [mode, setMode] = useState(initialMode);
  const [submitted, setSubmitted] = useState(false);

  const switchMode = (next) => {
    setMode(next);
    setSubmitted(false);
  };

  return (
    <AuthShell
      kicker="BBEW Storefront Account"
      headline="One platform. More possibilities."
      description="Sign in to track orders, save job lists, request quotations and switch smoothly between personal and approved trade contexts."
      bullets={[
        'Order tracking, VAT invoices and downloadable credit notes',
        'Saved baskets and repeat quick-order SKU lists',
        'Approved Trade Tier pricing and 30-day credit terms',
        'Protected by secure HTTP-only cookies and optional MFA',
      ]}
    >
      <div className="mb-6">
        <Tabs
          ariaLabel="Authentication flow"
          variant="underline"
          value={mode}
          onChange={switchMode}
          tabs={MODES.map((m) => ({ value: m.id, label: m.label }))}
        />
      </div>

      <PreviewBanner
        className="mb-6"
        text="UI preview mode — authentication submits nothing to browser storage. When connected to the backend, sign-in uses HTTP-only cookies and CSRF protection."
      />

      <SlidePanels index={MODES.findIndex((m) => m.id === mode)} panelKey={`${mode}-${submitted ? 'done' : 'form'}`}>

      {mode === 'signin' ? (
        <form
          className="space-y-5"
          onSubmit={(e) => {
            e.preventDefault();
            router.push('/account');
          }}
        >
          <div>
            <h2 className="text-h2 text-fg">Welcome back</h2>
            <p className="mt-1 text-body text-muted">Choose Personal or Trade after signing in if your email belongs to multiple accounts.</p>
          </div>
          <Field id="si-email" label="Email address" required>
            <input id="si-email" type="email" autoComplete="email" defaultValue="oliver.bennett@example.co.uk" className={inputClass} required />
          </Field>
          <Field id="si-password" label="Password" required>
            <input id="si-password" type="password" autoComplete="current-password" placeholder="Enter your password" className={inputClass} required />
          </Field>
          <div className="flex flex-wrap items-center justify-between gap-2 text-caption">
            <button type="button" onClick={() => switchMode('forgot')} className="font-strong text-fg underline underline-offset-4">
              Forgot password?
            </button>
            <button type="button" onClick={() => switchMode('mfa')} className="font-medium text-muted hover:text-fg">
              Preview MFA step
            </button>
          </div>
          <button type="submit" className={buttonClass({ variant: 'yellow', block: true })}>
            Sign in (preview account)
            <ArrowForwardIcon />
          </button>
          <div className="grid gap-3 border-t border-border pt-5 sm:grid-cols-2">
            <Link href="/register" className={buttonClass({ variant: 'outline', size: 'sm' })}>
              <PersonIcon />
              Create personal account
            </Link>
            <Link href="/trade/apply" className={buttonClass({ variant: 'dark', size: 'sm' })}>
              <WorkIcon />
              Apply for trade account
            </Link>
          </div>
        </form>
      ) : null}

      {mode === 'register' ? (
        submitted ? (
          <div className="space-y-4 py-6 text-center">
            <span className="mx-auto inline-grid size-14 place-items-center rounded-full bg-success-soft text-success">
              <CheckCircleIcon className="size-8" />
            </span>
            <h2 className="text-h2 text-fg">Check your inbox.</h2>
            <p className="mx-auto max-w-md text-body text-muted">
              We have sent a verification link to your email address. Confirm it to activate your personal BBEW account.
            </p>
            <div className="flex flex-wrap justify-center gap-2 pt-2">
              <button type="button" onClick={() => switchMode('verify')} className={buttonClass({ variant: 'yellow' })}>
                Preview verification screen
              </button>
              <Link href="/account" className={buttonClass({ variant: 'outline' })}>
                Open account preview
              </Link>
            </div>
          </div>
        ) : (
          <form
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
          >
            <div>
              <h2 className="text-h2 text-fg">Create account</h2>
              <p className="mt-1 text-body text-muted">Start with a personal account. You can apply for Trade pricing anytime.</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field id="reg-first" label="First name" required>
                <input id="reg-first" placeholder="Oliver" className={inputClass} required />
              </Field>
              <Field id="reg-last" label="Last name" required>
                <input id="reg-last" placeholder="Bennett" className={inputClass} required />
              </Field>
            </div>
            <Field id="reg-email" label="Email address" required>
              <input id="reg-email" type="email" placeholder="name@example.co.uk" className={inputClass} required />
            </Field>
            <Field id="reg-pass" label="Password" hint="Minimum 10 characters." required>
              <input id="reg-pass" type="password" minLength={10} placeholder="Create a strong password" className={inputClass} required />
            </Field>
            <button type="submit" className={buttonClass({ variant: 'yellow', block: true })}>
              Create my account
              <ArrowForwardIcon />
            </button>
            <p className="text-center text-caption text-muted">
              Already registered?{' '}
              <button type="button" onClick={() => switchMode('signin')} className="font-strong text-fg underline underline-offset-4">
                Sign in
              </button>
            </p>
          </form>
        )
      ) : null}

      {mode === 'verify' ? (
        <div className="space-y-5 py-4 text-center">
          <span className="mx-auto inline-grid size-14 place-items-center rounded-full bg-primary-soft text-primary-ink">
            <MailIcon className="size-7" />
          </span>
          <h2 className="text-h2 text-fg">Check your inbox.</h2>
          <p className="mx-auto max-w-md text-body text-muted">
            Click the verification link sent to <strong className="text-fg">oliver.bennett@example.co.uk</strong> to finish setting up your account.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/account" className={buttonClass({ variant: 'yellow' })}>
              Continue to account
            </Link>
            <button type="button" onClick={() => switchMode('signin')} className={buttonClass({ variant: 'outline' })}>
              Resend link
            </button>
          </div>
        </div>
      ) : null}

      {mode === 'forgot' ? (
        submitted ? (
          <div className="space-y-4 py-6 text-center">
            <span className="mx-auto inline-grid size-14 place-items-center rounded-full bg-success-soft text-success">
              <CheckCircleIcon className="size-8" />
            </span>
            <h2 className="text-h2 text-fg">Reset link sent.</h2>
            <p className="mx-auto max-w-md text-body text-muted">
              If an account exists for that email, a password reset link is on its way.
            </p>
            <button type="button" onClick={() => switchMode('reset')} className={buttonClass({ variant: 'dark' })}>
              Preview reset password form
            </button>
          </div>
        ) : (
          <form
            className="space-y-5"
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
          >
            <div>
              <h2 className="text-h2 text-fg">Forgot your password?</h2>
              <p className="mt-1 text-body text-muted">Enter your email address and we will send a secure reset link.</p>
            </div>
            <Field id="fp-email" label="Email address" required>
              <input id="fp-email" type="email" placeholder="name@example.co.uk" className={inputClass} required />
            </Field>
            <button type="submit" className={buttonClass({ variant: 'yellow', block: true })}>
              Send reset link
            </button>
            <button type="button" onClick={() => switchMode('signin')} className="text-caption font-strong text-muted hover:text-fg">
              ← Back to sign in
            </button>
          </form>
        )
      ) : null}

      {mode === 'reset' ? (
        submitted ? (
          <div className="space-y-4 py-6 text-center">
            <span className="mx-auto inline-grid size-14 place-items-center rounded-full bg-success-soft text-success">
              <CheckCircleIcon className="size-8" />
            </span>
            <h2 className="text-h2 text-fg">Password updated.</h2>
            <p className="text-body text-muted">Your password has been updated. You can now sign in safely.</p>
            <button type="button" onClick={() => switchMode('signin')} className={buttonClass({ variant: 'yellow' })}>
              Return to sign in
            </button>
          </div>
        ) : (
          <form
            className="space-y-5"
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
          >
            <span className="inline-grid size-12 place-items-center rounded-xl bg-panel text-fg">
              <KeyIcon className="size-6" />
            </span>
            <div>
              <h2 className="text-h2 text-fg">Create a new password.</h2>
              <p className="mt-1 text-body text-muted">Choose at least 10 characters with a mix of words, numbers or symbols.</p>
            </div>
            <Field id="rp-new" label="New password" required>
              <input id="rp-new" type="password" minLength={10} className={inputClass} required />
            </Field>
            <Field id="rp-confirm" label="Confirm new password" required>
              <input id="rp-confirm" type="password" minLength={10} className={inputClass} required />
            </Field>
            <button type="submit" className={buttonClass({ variant: 'yellow', block: true })}>
              Update password
            </button>
          </form>
        )
      ) : null}

      {mode === 'mfa' ? (
        <form
          className="space-y-5"
          onSubmit={(e) => {
            e.preventDefault();
            router.push('/account');
          }}
        >
          <span className="inline-grid size-12 place-items-center rounded-xl bg-panel text-fg">
            <ShieldIcon className="size-6" />
          </span>
          <div>
            <h2 className="text-h2 text-fg">Let’s verify it’s you.</h2>
            <p className="mt-1 text-body text-muted">Enter the 6-digit code from your authenticator app (preview only).</p>
          </div>
          <Field id="mfa-code" label="Verification code" required>
            <input id="mfa-code" inputMode="numeric" maxLength={6} placeholder="123456" className={`${inputClass} font-mono tracking-widest`} required />
          </Field>
          <button type="submit" className={buttonClass({ variant: 'yellow', block: true })}>
            Verify &amp; continue
          </button>
        </form>
      ) : null}
      </SlidePanels>
    </AuthShell>
  );
}
