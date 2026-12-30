'use client';

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useLayoutEffect, useMemo, useState } from 'react';

import { Field, inputClass } from '@/components/shop/PageShell';
import { StatusBadge } from '@/components/shop/StatusBadge';
import { buttonClass } from '@/components/ui/button';
import { Select } from '@/components/ui/Select';
import { cn } from '@/lib/cn';
import { IS_MOCK, PASSWORD_MIN } from '@/lib/config';
import { formatDate, formatDateTime } from '@/lib/format';
import { useResource } from '@/lib/hooks/useResource';
import { accountService } from '@/lib/services/account';
import { useShop } from '@/lib/shop/ShopProvider';

import { AccountHeader, BackBar, FilterChips, Notice, Panel } from './ui';

/*
 * Screens 069–077 and 100. 069, 070 and 071 are hubs (the account sidebar shows);
 * the security screens 072–077 and the context switch 100 are narrow flow pages with a
 * back button, as in the designs.
 */

const fullName = (p) => `${p.firstName} ${p.lastName}${IS_MOCK ? ' (Demo)' : ''}`;

/** A row label above its value (071 personal details). */
function Detail({ label, children }) {
  return (
    <div>
      <p className="text-meta text-muted">{label}</p>
      <p className="text-caption font-strong break-words text-fg">{children}</p>
    </div>
  );
}

/** A checkbox row with its label and help text on the left (070). */
function ToggleRow({ name, title, help, defaultChecked }) {
  return (
    <label className="flex min-h-11 cursor-pointer items-center justify-between gap-4 py-1">
      <span>
        <span className="block text-body font-strong text-fg">{title}</span>
        <span className="block text-meta text-muted">{help}</span>
      </span>
      <input type="checkbox" name={name} defaultChecked={defaultChecked} className="size-4 shrink-0 accent-ink" />
    </label>
  );
}

/** The ticked confirmation used by 074 and 077. */
function CheckLine({ name, defaultChecked, children }) {
  return (
    <label className="flex min-h-11 cursor-pointer items-center gap-2.5 text-caption font-text text-fg">
      <input type="checkbox" name={name} defaultChecked={defaultChecked} className="size-4 shrink-0 accent-ink" />
      <span>{children}</span>
    </label>
  );
}

/**
 * Clears transient messages when the page is hidden by <Activity>. `reset` may only
 * call state setters (they are stable), so the effect runs once.
 */
function useResetOnHide(reset) {
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useLayoutEffect(() => () => reset(), []);
}

/* ------------------------------------------------------------------ */
/* 069 & 070: Notifications                                            */
/* ------------------------------------------------------------------ */

const CATEGORY = {
  QUOTATION: { label: 'Quotation', action: 'Open Quotation', primary: true },
  ORDER: { label: 'Order & Delivery', action: 'Track / Details' },
  REFUND: { label: 'Refund', action: 'View Timeline' },
  SUPPORT: { label: 'Support', action: 'View Ticket' },
  SECURITY: { label: 'Account & Security', action: 'Review Security' },
};

const READ_FILTERS = [
  { value: 'all', label: 'All' },
  { value: 'unread', label: 'Unread Only' },
];

/** Screen 069: Notifications Centre. */
export function NotificationsView() {
  const { data: items } = useResource(() => accountService.listNotifications(), []);
  const [readIds, setReadIds] = useState(() => new Set());
  const [show, setShow] = useState('all');
  const [category, setCategory] = useState('all');

  const list = useMemo(
    () => (items ?? []).map((n) => ({ ...n, read: n.read || readIds.has(n.id) })),
    [items, readIds],
  );
  const unread = list.filter((n) => !n.read).length;
  const shown = list.filter((n) => (show === 'all' || !n.read) && (category === 'all' || n.category === category));
  const categories = [
    { value: 'all', label: 'All Categories' },
    ...Object.entries(CATEGORY)
      .filter(([key]) => list.some((n) => n.category === key))
      .map(([value, c]) => ({ value, label: c.label })),
  ];

  return (
    <div className="space-y-6">
      <AccountHeader
        title={
          <span className="inline-flex flex-wrap items-center gap-3">
            Notifications Centre
            {unread > 0 ? <StatusBadge tone="active" label={`${unread} Unread`} className="align-middle" /> : null}
          </span>
        }
        subtitle="Transactional order, delivery, quotation, refund and security alerts. Marketing preferences are managed separately."
        actions={
          <>
            <button
              type="button"
              disabled={unread === 0}
              onClick={() => setReadIds(new Set(list.map((n) => n.id)))}
              className={buttonClass({ variant: 'outline', size: 'sm' })}
            >
              Mark All Read
            </button>
            <Link href="/account/notifications/preferences" className={buttonClass({ variant: 'outline', size: 'sm' })}>
              Notification Preferences
            </Link>
          </>
        }
      />

      <div className="animate-appear flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border bg-surface p-4">
        <FilterChips label="Show notifications" options={READ_FILTERS} value={show} onChange={setShow} />
        <Select
          aria-label="Filter by category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          options={categories}
          className="w-full sm:w-56"
        />
      </div>

      <section aria-label="Notifications" className="animate-appear divide-y divide-border rounded-lg border border-border bg-surface">
        {items === undefined ? (
          <div className="h-48 animate-pulse bg-panel" />
        ) : shown.length === 0 ? (
          <p className="p-6 text-body font-text text-muted">No notifications match these filters.</p>
        ) : (
          shown.map((n) => {
            const c = CATEGORY[n.category] ?? { label: n.category, action: 'View Details' };
            return (
              <article key={n.id} className="flex flex-wrap items-center justify-between gap-4 p-5 sm:p-6">
                <div className="min-w-0 space-y-1">
                  <p className={cn('text-meta font-strong', n.read ? 'text-muted' : 'text-fg')}>
                    {c.label} · {n.read ? 'Read' : 'Unread'} · {formatDate(n.createdAt)}
                  </p>
                  <h2 className="text-h5 text-pretty text-fg">{n.title}</h2>
                  <p className="text-caption font-text text-pretty text-muted">{n.body}</p>
                </div>
                <Link
                  href={n.href}
                  onClick={() => setReadIds((ids) => new Set(ids).add(n.id))}
                  className={buttonClass({ variant: c.primary ? 'yellow' : 'outline', size: 'sm' })}
                >
                  {c.action}
                </Link>
              </article>
            );
          })
        )}
      </section>
    </div>
  );
}

/** Screen 070: Notification Preferences. */
export function NotificationPreferencesView() {
  const { data: prefs } = useResource(() => accountService.getNotificationPreferences(), []);
  const { data: profile } = useResource(() => accountService.getProfile(), []);
  const [saved, setSaved] = useState(false);
  useResetOnHide(() => setSaved(false));

  return (
    <div className="space-y-6">
      <AccountHeader
        title="Notification Preferences"
        subtitle="Essential transactional & security notices are kept separate from optional marketing communications."
        actions={
          <Link href="/account/notifications" className={buttonClass({ variant: 'outline', size: 'sm' })}>
            Back to Notifications
          </Link>
        }
      />

      {saved ? (
        <Notice tone="success" role="status">
          Notification preferences saved{profile ? ` for ${profile.email}` : ''}.
        </Notice>
      ) : null}

      {prefs === undefined ? (
        <div className="h-96 animate-pulse rounded-lg bg-panel" />
      ) : (
        <form
          onSubmit={(event) => {
            event.preventDefault();
            setSaved(true);
          }}
          className="space-y-6"
        >
          <Panel
            ruled
            title="Essential Transactional & Security Notices"
            description="Matching branded BBEW UK emails are sent for actual account events. Security alerts cannot be disabled."
          >
            <ToggleRow
              name="orders"
              title="Order, Dispatch & Delivery Updates"
              help="Order confirmations, courier tracking and VAT invoice availability."
              defaultChecked={prefs?.orders}
            />
            <ToggleRow
              name="quotesReturns"
              title="Quotation & Return / Refund Updates"
              help="Quotation responses, RMA inspection updates, credit notes and refund settlement."
              defaultChecked={prefs?.quotesReturns}
            />
            <div className="flex min-h-11 items-center justify-between gap-4 py-1">
              <div>
                <p className="text-body font-strong text-fg">Account & Security Alerts</p>
                <p className="text-meta text-muted">Password resets, new sign-ins and email verification (always enabled).</p>
              </div>
              <StatusBadge tone="neutral" label="Always On" className="shrink-0" />
            </div>
          </Panel>

          <Panel
            ruled
            title="Optional Marketing & Product Updates"
            description="Opt-in only. Turning these off never affects your orders, quotes or support tickets."
          >
            <ToggleRow
              name="productLaunches"
              title="New Electrical Product Launches"
              help="Monthly digest of new lighting, switchgear and test equipment."
              defaultChecked={prefs?.productLaunches}
            />
            <ToggleRow
              name="offers"
              title="Seasonal UK Offers & Clearance"
              help="Occasional price-drop alerts on stocked lines."
              defaultChecked={prefs?.offers}
            />
          </Panel>

          <div className="flex justify-end">
            <button type="submit" className={buttonClass({ variant: 'yellow' })}>
              Save Preferences
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 071–073: Profile                                                    */
/* ------------------------------------------------------------------ */

const VAT_DISPLAY = [
  { value: 'INCL', label: 'Show prices including 20% UK VAT' },
  { value: 'EXCL', label: 'Show prices excluding UK VAT (with VAT shown at checkout)' },
];

/** Screen 071: Personal Profile & Security. */
export function ProfileView() {
  const { data: profile } = useResource(() => accountService.getProfile(), []);
  const { data: sessions } = useResource(() => accountService.listSessions(), []);

  const security = profile
    ? [
        {
          title: 'Email Address',
          text: 'Change your sign-in email with password reauthentication and verification link.',
          href: '/account/profile/email',
          action: 'Change Email',
        },
        {
          title: 'Password',
          text: `Last updated ${formatDate(profile.passwordUpdatedAt)}. Requires current password reauthentication.`,
          href: '/account/security/password',
          action: 'Change Password',
        },
        {
          title: 'Multi-Factor Authentication (MFA)',
          text: profile.mfaEnabled ? 'Authenticator app configured and active.' : 'Not set up. Add an authenticator app to protect sign-in.',
          href: '/account/security/mfa',
          action: 'Manage MFA',
        },
        {
          title: 'Active Sessions',
          text: sessions
            ? `${sessions.length} active signed-in ${sessions.length === 1 ? 'device' : 'devices'}. Sign out individual devices at any time.`
            : 'Sign out individual devices at any time.',
          href: '/account/security/sessions',
          action: 'View Sessions',
        },
        {
          title: 'Privacy & Account Closure',
          text: 'Request a personal data export or account closure under UK GDPR.',
          href: '/account/security/privacy',
          action: 'Privacy & Closure',
        },
      ]
    : [];

  return (
    <div className="space-y-6">
      <AccountHeader
        title="Personal Profile & Security"
        subtitle="Manage your own-account details, verified email, password, MFA, active sessions and UK privacy requests. Sensitive actions require reauthentication."
        actions={
          <Link href="/sign-in" className={buttonClass({ variant: 'outline', size: 'sm' })}>
            Sign Out
          </Link>
        }
      />

      {!profile ? (
        <div className="h-96 animate-pulse rounded-lg bg-panel" />
      ) : (
        <>
          <Panel
            ruled
            title="Personal Details"
            action={
              <Link href="/account/profile/edit" className={buttonClass({ variant: 'yellow', size: 'sm' })}>
                Edit Profile
              </Link>
            }
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Detail label="Full Name">{fullName(profile)}</Detail>
              <Detail label="UK Telephone">{profile.phone}</Detail>
              <Detail label="Verified Email">
                {profile.email}
                {profile.emailVerified ? <span className="ml-1.5 text-meta text-success">Verified</span> : null}
              </Detail>
              <Detail label="Price Display Preference">
                {profile.vatDisplay === 'EXCL' ? 'Prices shown excluding UK VAT' : 'Prices shown including 20% UK VAT'}
              </Detail>
            </div>
          </Panel>

          <section aria-label="Sign-in and security" className="animate-appear divide-y divide-border rounded-lg border border-border bg-surface">
            {security.map((row) => (
              <div key={row.href} className="flex flex-wrap items-center justify-between gap-4 p-5 sm:p-6">
                <div className="min-w-0">
                  <h3 className="text-h5 text-fg">{row.title}</h3>
                  <p className="text-caption font-text text-pretty text-muted">{row.text}</p>
                </div>
                <Link href={row.href} className={buttonClass({ variant: 'outline', size: 'sm' })}>
                  {row.action}
                </Link>
              </div>
            ))}
          </section>
        </>
      )}
    </div>
  );
}

const UK_PHONE = /^(?:\+44|0)\d{9,10}$/;

/** Screen 072: Edit Profile. */
export function EditProfileView() {
  const { data: profile } = useResource(() => accountService.getProfile(), []);
  const { flash } = useShop();
  const router = useRouter();
  const [error, setError] = useState(false);
  const [vat, setVat] = useState(null);
  useResetOnHide(() => setError(false));

  function submit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get('name') || '').trim();
    const phone = String(form.get('phone') || '').replace(/[\s()-]/g, '');
    const ok = name.includes(' ') && UK_PHONE.test(phone);
    setError(!ok);
    if (!ok) return;
    flash('Profile saved');
    router.push('/account/profile');
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <BackBar href="/account/profile" label="Back to Profile" />
      <AccountHeader
        title="Edit Profile"
        subtitle="Update your name, UK contact number and display preferences. Email changes require separate verification."
      />

      {error ? (
        <Notice tone="danger" role="alert">
          Please enter your full name and a valid UK telephone number.
        </Notice>
      ) : null}

      {!profile ? (
        <div className="h-96 animate-pulse rounded-lg bg-panel" />
      ) : (
        <form noValidate onSubmit={submit} className="animate-appear space-y-5 rounded-lg border border-border bg-surface p-5 sm:p-8">
          <Field id="ep-name" label="Full Name">
            <input id="ep-name" name="name" autoComplete="name" defaultValue={`${profile.firstName} ${profile.lastName}`} className={inputClass} />
          </Field>
          <Field id="ep-phone" label="UK Telephone">
            <input id="ep-phone" name="phone" type="tel" autoComplete="tel" defaultValue={profile.phone} className={inputClass} />
          </Field>
          <Field id="ep-email" label="Verified Email">
            <div className="flex gap-2.5">
              <input id="ep-email" type="email" value={profile.email} disabled className={cn(inputClass, 'min-w-0 flex-1')} />
              <Link href="/account/profile/email" className={buttonClass({ variant: 'outline', className: 'shrink-0' })}>
                Change Email
              </Link>
            </div>
          </Field>
          <Field id="ep-vat" label="Default VAT Display Preference">
            <Select id="ep-vat" name="vatDisplay" value={vat ?? profile.vatDisplay} onChange={(e) => setVat(e.target.value)} options={VAT_DISPLAY} />
          </Field>
          <div className="flex flex-wrap justify-end gap-3 border-t border-border pt-5">
            <Link href="/account/profile" className={buttonClass({ variant: 'outline' })}>
              Cancel
            </Link>
            <button type="submit" className={buttonClass({ variant: 'yellow' })}>
              Save Profile
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

/** The narrow centred card of 073 and 074. */
function SecurityCard({ title, intro, children }) {
  return (
    <div className="animate-appear mx-auto w-full max-w-md space-y-5 rounded-lg border border-border bg-surface p-6 sm:p-8">
      <div className="space-y-1">
        <h1 className="text-h3 text-fg">{title}</h1>
        <p className="text-caption font-text text-pretty text-muted">{intro}</p>
      </div>
      {children}
    </div>
  );
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Screen 073: Change Email Address. */
export function ChangeEmailView() {
  const { data: profile } = useResource(() => accountService.getProfile(), []);
  const [state, setState] = useState('idle');
  useResetOnHide(() => setState('idle'));

  function submit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const ok = String(form.get('password') || '') && EMAIL.test(String(form.get('email') || '').trim());
    setState(ok ? 'sent' : 'error');
  }

  return (
    <div className="space-y-6">
      <BackBar href="/account/profile" label="Back to Profile" />
      <SecurityCard
        title="Change Email Address"
        intro={
          <>
            Current verified email: <strong className="font-strong text-fg">{profile?.email ?? '…'}</strong>. Reauthentication is required.
          </>
        }
      >
        {state === 'error' ? (
          <Notice tone="danger" role="alert">
            Unable to verify your request. Please check your current password and enter a valid email address.
          </Notice>
        ) : null}
        {state === 'sent' ? (
          <Notice tone="plain" role="status">
            Verification link sent. Your current email stays active until the new address is verified.
          </Notice>
        ) : null}
        <form noValidate onSubmit={submit} className="space-y-4">
          <Field id="ce-password" label="Current Password (Reauthentication)">
            <input id="ce-password" name="password" type="password" autoComplete="current-password" placeholder="Enter your current password" className={inputClass} />
          </Field>
          <Field id="ce-email" label="New Email Address">
            <input id="ce-email" name="email" type="email" autoComplete="email" placeholder="name@example.co.uk" className={inputClass} />
          </Field>
          <button type="submit" className={buttonClass({ variant: 'yellow', block: true })}>
            Send Verification Link
          </button>
        </form>
      </SecurityCard>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 074–077: Security                                                   */
/* ------------------------------------------------------------------ */

/** Screen 074: Change Password. */
export function ChangePasswordView() {
  const [state, setState] = useState('idle');
  useResetOnHide(() => setState('idle'));

  function submit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const current = String(form.get('current') || '');
    const next = String(form.get('next') || '');
    const ok = current && next.length >= PASSWORD_MIN && next === String(form.get('confirm') || '');
    setState(ok ? (form.get('signOutOthers') === 'on' ? 'done-signed-out' : 'done') : 'error');
  }

  return (
    <div className="space-y-6">
      <BackBar href="/account/profile" label="Back to Profile" />
      <SecurityCard
        title="Change Password"
        intro={`Use at least ${PASSWORD_MIN} characters with mixed case, a number and a symbol. Requires current password reauthentication.`}
      >
        {state === 'error' ? (
          <Notice tone="danger" role="alert">
            Unable to update password. Ensure your current password is entered and the new passwords match (minimum {PASSWORD_MIN} characters).
          </Notice>
        ) : null}
        {state.startsWith('done') ? (
          <Notice tone="success" role="status">
            Password updated.{state === 'done-signed-out' ? ' Other active sessions have been signed out.' : ''}
          </Notice>
        ) : null}
        <form noValidate onSubmit={submit} className="space-y-4">
          <Field id="cp-current" label="Current Password">
            <input id="cp-current" name="current" type="password" autoComplete="current-password" placeholder="Enter current password" className={inputClass} />
          </Field>
          <Field id="cp-next" label="New Password">
            <input id="cp-next" name="next" type="password" autoComplete="new-password" placeholder={`Minimum ${PASSWORD_MIN} characters`} className={inputClass} />
          </Field>
          <Field id="cp-confirm" label="Confirm New Password">
            <input id="cp-confirm" name="confirm" type="password" autoComplete="new-password" placeholder="Re-enter new password" className={inputClass} />
          </Field>
          <CheckLine name="signOutOthers" defaultChecked>
            Sign out all other active sessions on update
          </CheckLine>
          <button type="submit" className={buttonClass({ variant: 'yellow', block: true })}>
            Update Password
          </button>
        </form>
      </SecurityCard>
    </div>
  );
}

/** Screen 075: MFA Security Settings. */
export function MfaSettingsView() {
  const { data: profile } = useResource(() => accountService.getProfile(), []);
  const { flash } = useShop();
  const [pending, setPending] = useState(null); // 'reconfigure' | 'codes'
  const [error, setError] = useState(false);
  useResetOnHide(() => {
    setPending(null);
    setError(false);
  });

  function verify(event) {
    event.preventDefault();
    const ok = Boolean(String(new FormData(event.currentTarget).get('password') || ''));
    setError(!ok);
    if (!ok) return;
    flash(pending === 'codes' ? 'New recovery codes sent to your verified email' : 'Authenticator reset. Scan the new code to finish setup');
    setPending(null);
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <BackBar href="/account/profile" label="Back to Profile" />
      <AccountHeader
        title="MFA Security Settings"
        subtitle="Protect your BBEW UK account with two-step verification. Reauthentication is required to change MFA methods or regenerate backup codes."
      />

      {!profile ? (
        <div className="h-64 animate-pulse rounded-lg bg-panel" />
      ) : (
        <>
          <Panel>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <h2 className="text-h5 text-fg">Authenticator App (TOTP)</h2>
                  <StatusBadge tone={profile.mfaEnabled ? 'success' : 'muted'} label={profile.mfaEnabled ? 'Configured' : 'Not configured'} />
                </div>
                <p className="mt-0.5 text-caption font-text text-muted">
                  {profile.mfaEnabled ? `Added ${formatDate(profile.mfaAddedAt)} · ` : ''}Primary verification method for sign-in and sensitive changes.
                </p>
              </div>
              <button type="button" onClick={() => setPending('reconfigure')} className={buttonClass({ variant: 'outline', size: 'sm' })}>
                Reconfigure
              </button>
            </div>
          </Panel>

          <Panel>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-h5 text-fg">One-Time Recovery Codes</h2>
                <p className="mt-0.5 text-caption font-text text-muted">
                  {profile.recoveryCodesLeft} unused backup codes stored securely (never displayed in plaintext without reauthentication).
                </p>
              </div>
              <button type="button" onClick={() => setPending('codes')} className={buttonClass({ variant: 'yellow', size: 'sm' })}>
                Regenerate Codes
              </button>
            </div>
          </Panel>

          {pending ? (
            <Panel as="div">
              <h3 className="text-h5 text-fg">Reauthentication Required</h3>
              <p className="text-caption font-text text-muted">Enter your current password to continue with this security change.</p>
              {error ? (
                <Notice tone="danger" role="alert">
                  Enter your current password to continue.
                </Notice>
              ) : null}
              <form noValidate onSubmit={verify} className="flex flex-col gap-3 xs:flex-row">
                <input
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  aria-label="Current password"
                  placeholder="Current password"
                  className={cn(inputClass, 'min-w-0 flex-1')}
                />
                <button type="submit" className={buttonClass({ variant: 'dark' })}>
                  Verify
                </button>
              </form>
            </Panel>
          ) : null}
        </>
      )}
    </div>
  );
}

/** Screen 076: Active Sessions. */
export function ActiveSessionsView() {
  const { data } = useResource(() => accountService.listSessions(), []);
  const [removed, setRemoved] = useState(() => new Set());
  const [message, setMessage] = useState(null);
  useResetOnHide(() => setMessage(null));

  const sessions = (data ?? []).filter((s) => !removed.has(s.id));
  const others = sessions.filter((s) => !s.current);

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <BackBar href="/account/profile" label="Back to Profile">
        <button
          type="button"
          disabled={others.length === 0}
          onClick={() => {
            setRemoved((ids) => new Set([...ids, ...others.map((s) => s.id)]));
            setMessage('All other sessions signed out.');
          }}
          className={buttonClass({ variant: 'dangerOutline', size: 'sm' })}
        >
          Sign Out All Other Sessions
        </button>
      </BackBar>
      <AccountHeader
        title="Active Sessions"
        subtitle="Devices currently signed in to your BBEW UK account. Sign out any unfamiliar session immediately and update your password."
      />

      {message ? (
        <Notice tone="success" role="status">
          {message}
        </Notice>
      ) : null}

      <section aria-label="Signed-in devices" className="animate-appear divide-y divide-border rounded-lg border border-border bg-surface">
        {data === undefined ? (
          <div className="h-48 animate-pulse bg-panel" />
        ) : (
          sessions.map((s) => (
            <article key={s.id} className="flex flex-wrap items-center justify-between gap-4 p-5 sm:p-6">
              <div className="min-w-0 space-y-1">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h2 className="text-h5 text-fg">{s.device}</h2>
                  {s.current ? <StatusBadge tone="active" label="Current Session" /> : null}
                </div>
                <p className="text-caption font-text text-muted">
                  {s.location} · {s.current ? `Active now (${formatDate(s.lastActive)})` : `Last active ${formatDateTime(s.lastActive)}`}
                </p>
              </div>
              {s.current ? (
                s.mfaVerified ? <span className="text-meta text-muted">Verified MFA</span> : null
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setRemoved((ids) => new Set(ids).add(s.id));
                    setMessage('Selected session signed out.');
                  }}
                  className={buttonClass({ variant: 'dangerOutline', size: 'sm' })}
                >
                  Sign Out
                </button>
              )}
            </article>
          ))
        )}
      </section>
    </div>
  );
}

/** Screen 077: Privacy & Account Closure. */
export function PrivacyClosureView() {
  const { data: profile } = useResource(() => accountService.getProfile(), []);
  const [exported, setExported] = useState(false);
  const [closure, setClosure] = useState('idle');
  useResetOnHide(() => {
    setExported(false);
    setClosure('idle');
  });

  function submit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setClosure(String(form.get('password') || '') && form.get('confirm') === 'on' ? 'sent' : 'error');
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <BackBar href="/account/profile" label="Back to Profile">
        <Link href="/privacy" className={buttonClass({ variant: 'outline', size: 'sm' })}>
          UK Privacy Policy
        </Link>
      </BackBar>
      <AccountHeader
        title="Privacy & Account Closure"
        subtitle="Exercise your UK GDPR rights or submit an account closure request. Reauthentication is required."
      />

      <Panel>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="max-w-lg space-y-1">
            <h2 className="text-h5 text-fg">Personal Data Export</h2>
            <p className="text-caption font-text text-pretty text-muted">
              Request a copy of your profile, saved baskets, orders and support history sent to your verified email.
            </p>
          </div>
          <button type="button" onClick={() => setExported(true)} className={buttonClass({ variant: 'outline', size: 'sm' })}>
            Request Data Export
          </button>
        </div>
      </Panel>

      {exported ? (
        <Notice tone="success" role="status">
          Data export request logged. You will receive a secure download link by email once prepared.
        </Notice>
      ) : null}

      <Panel padding="lg" stack={5}>
        <div className="space-y-1">
          <p className="text-meta font-strong uppercase tracking-wider text-danger">Account Closure Request</p>
          <h2 className="text-h5 text-fg">Request Account Closure</h2>
        </div>
        <Notice title="Statutory UK Record Retention">
          Closing your account disables sign-in and clears optional marketing preferences. Under UK tax and accounting law,
          historical VAT invoices, credit notes and completed order records are retained for statutory retention periods and
          cannot be immediately deleted.
        </Notice>
        {closure === 'error' ? (
          <Notice tone="danger" role="alert">
            Please enter your current password and tick the confirmation box to submit an account closure request.
          </Notice>
        ) : null}
        {closure === 'sent' ? (
          <Notice tone="plain" role="status">
            Account closure request submitted. A confirmation email has been sent to {profile?.email ?? 'your verified email'}.
          </Notice>
        ) : null}
        <form noValidate onSubmit={submit} className="space-y-4">
          <Field id="pc-password" label="Current Password (Reauthentication)">
            <input id="pc-password" name="password" type="password" autoComplete="current-password" placeholder="Enter your current password" className={inputClass} />
          </Field>
          <CheckLine name="confirm">
            I understand my account will be closed and statutory UK financial records will be retained as required by law.
          </CheckLine>
          <button type="submit" className={buttonClass({ variant: 'danger' })}>
            Submit Closure Request
          </button>
        </form>
      </Panel>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 100: Context switch                                                 */
/* ------------------------------------------------------------------ */

const CONTEXT_RULES = [
  ['Explicit Merge or Replace:', 'Switching contexts or signing in preserves your basket and offers explicit merge or replacement with live price, stock and VAT revalidation.'],
  ['Quick Order & Bulk Order:', 'Quick Order working lists transfer explicitly to the basket; Bulk Order adds directly to the basket.'],
  ['Checkout Continuity:', 'Signed-out shoppers choose guest, customer or trade at checkout; signed-in shoppers proceed directly with their verified context.'],
  ['No Reservation or Conversion:', 'Opening a page or saving a list never charges or reserves stock. Quotations are request-only and never convert into orders.'],
];

/** Screen 100: Select Authorised Purchasing Context. `?current=business` when opened from the trade portal. */
export function ContextSwitcherView() {
  const { data: contexts } = useResource(() => accountService.listContexts(), []);
  const { count } = useShop();
  const currentType = useSearchParams().get('current') === 'business' ? 'BUSINESS' : 'PERSONAL';

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <BackBar href={currentType === 'BUSINESS' ? '/trade' : '/account'} label="Back to Overview">
        <Link href="/basket" className={buttonClass({ variant: 'outline', size: 'sm' })}>
          View Active Basket{count > 0 ? ` (${count})` : ''}
        </Link>
      </BackBar>
      <AccountHeader
        title="Select Authorised Purchasing Context"
        subtitle="Switching context preserves your selection, filters, quantities and basket items, then revalidates live stock, pricing and 20% UK VAT."
      />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {contexts === undefined
          ? [0, 1].map((i) => <div key={i} className="h-64 animate-pulse rounded-lg bg-panel" />)
          : contexts.map((ctx) => {
              const business = ctx.type === 'BUSINESS';
              const active = ctx.type === currentType;
              const noun = business ? 'Business' : 'Personal';
              return (
                <section
                  key={ctx.id}
                  aria-labelledby={`${ctx.id}-name`}
                  className={cn(
                    'animate-appear flex flex-col justify-between gap-5 rounded-lg bg-surface p-6 shadow-card',
                    active ? 'border-2 border-selected' : 'border border-border',
                  )}
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      {active ? (
                        <StatusBadge tone="active" label="Active Context" />
                      ) : (
                        <StatusBadge tone="neutral" label={business ? 'Business Trade' : 'Personal Customer'} />
                      )}
                      {business && ctx.tradeStatus === 'APPROVED' ? (
                        <span className="text-meta font-strong text-success">Verified {ctx.tier}</span>
                      ) : (
                        <span className="text-meta font-medium text-muted">{business ? ctx.tier : 'Retail Pricing'}</span>
                      )}
                    </div>
                    <h2 id={`${ctx.id}-name`} className="text-h4 text-fg">
                      {ctx.name}
                      {IS_MOCK ? ' (Demo)' : ''}
                      {business ? '' : ' (Personal)'}
                    </h2>
                    <p className="text-body font-text text-pretty text-muted">
                      {business
                        ? `Account ${ctx.accountNumber} · ${ctx.tier} ex-VAT pricing, business VAT invoices, site addresses and PO references.`
                        : 'Standard retail pricing inc. 20% UK VAT, personal delivery addresses and standard customer order history.'}
                    </p>
                  </div>
                  <Link
                    href={business ? '/trade' : '/account'}
                    className={buttonClass({ variant: active ? 'yellow' : 'outline', block: true })}
                  >
                    {active ? `Continue in ${noun} Context` : `Switch to ${noun} Context`}
                  </Link>
                </section>
              );
            })}
      </div>

      <Panel ruled title="Basket & Purchasing Rules on Context Switch" className="shadow-card">
        <div className="grid grid-cols-1 gap-4 text-body font-text text-muted sm:grid-cols-2">
          {CONTEXT_RULES.map(([title, text]) => (
            <p key={title}>
              <strong className="font-strong text-fg">{title}</strong> {text}
            </p>
          ))}
        </div>
      </Panel>
    </div>
  );
}
