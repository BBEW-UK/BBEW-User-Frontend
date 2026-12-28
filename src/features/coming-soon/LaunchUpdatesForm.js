'use client';

import { motion } from 'motion/react';
import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';

import { CheckCircleIcon, ErrorIcon, NotificationsIcon, SendIcon } from '@/components/icons';
import { ApiNotAvailableError, errorMessage } from '@/lib/api/errors';
import { cn } from '@/lib/cn';
import { transition } from '@/lib/motion';
import { revealField } from '@/lib/revealField';
import { launchService } from '@/lib/services/launch';

import { SIGN_UP } from './content';

const IDLE = { kind: 'idle', message: '' };

/** The bell swings like it's ringing while the heading is hovered. */
const BELL = {
  rest: { rotate: 0 },
  ring: {
    rotate: [0, 18, -16, 13, -10, 6, -3, 0],
    transition: { duration: 0.9, ease: 'easeInOut', repeat: Infinity, repeatDelay: 0.25 },
  },
};
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Every link to the sign-up panel (hero, benefit card, closing call to action). */
const SIGN_UP_LINK = 'a[href="#launch-updates"]';

/**
 * "Get launch updates" (docs/bbew-coming-soon.html): a frosted card with the email field
 * (its round submit button sits inside the field), the consent box and one result line.
 *
 * @param {{ onOpenPrivacy: () => void }} props
 */
export function LaunchUpdatesForm({ onOpenPrivacy }) {
  const id = useId();
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState(IDLE);
  const submitting = status.kind === 'submitting';

  // Activity keeps this route mounted while hidden; clear the result line when it hides.
  useLayoutEffect(() => () => setStatus(IDLE), []);

  // Links to the sign-up panel scroll to the email field and put the cursor in it, rather
  // than only jumping to the panel. Also when the page opens at #launch-updates.
  const emailRef = useRef(null);
  useEffect(() => {
    /** @param {MouseEvent} event */
    function onClick(event) {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (!(event.target instanceof Element) || !event.target.closest(SIGN_UP_LINK)) return;
      event.preventDefault();
      revealField(emailRef.current);
    }
    document.addEventListener('click', onClick);
    if (window.location.hash === '#launch-updates') revealField(emailRef.current);
    return () => document.removeEventListener('click', onClick);
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    if (submitting) return;
    const form = event.currentTarget;
    // Bots fill the hidden field; people never see it.
    if (form.elements.namedItem('website')?.value) return;

    const address = email.trim();
    if (!EMAIL_PATTERN.test(address)) {
      setStatus({ kind: 'error', message: 'Enter a valid work email address.' });
      form.elements.namedItem('email')?.focus();
      return;
    }
    if (!consent) {
      setStatus({ kind: 'error', message: 'Please tick the box to agree to receive launch updates.' });
      form.elements.namedItem('consent')?.focus();
      return;
    }

    setStatus({ kind: 'submitting', message: '' });
    try {
      await launchService.subscribe({ email: address });
      setEmail('');
      setConsent(false);
      setStatus({ kind: 'success', message: 'Thanks. We’ll let you know when the new BBEW website is ready.' });
    } catch (error) {
      const message =
        error instanceof ApiNotAvailableError
          ? 'Launch updates are not open yet. Please try again soon.'
          : errorMessage(error);
      setStatus({ kind: 'error', message });
    }
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      aria-labelledby={`${id}-title`}
      className="glass-bright relative mx-auto w-full max-w-108 rounded-xl border border-glass-bright-border p-4.5 shadow-glass sm:p-6 md:p-4.5 xl:p-6"
    >
      <motion.h3
        id={`${id}-title`}
        initial="rest"
        animate="rest"
        whileHover="ring"
        className="mb-4 flex w-fit cursor-default items-center gap-2.5 text-h6"
      >
        <motion.span variants={BELL} className="origin-top">
          <NotificationsIcon className="size-5.5" />
        </motion.span>
        {SIGN_UP.heading}
      </motion.h3>

      <label htmlFor={`${id}-email`} className="sr-only">
        {SIGN_UP.emailLabel}
      </label>
      <div className="relative">
        <input
          ref={emailRef}
          id={`${id}-email`}
          type="email"
          name="email"
          autoComplete="email"
          inputMode="email"
          spellCheck={false}
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder={SIGN_UP.emailPlaceholder}
          aria-describedby={`${id}-status`}
          aria-invalid={status.kind === 'error' && !EMAIL_PATTERN.test(email.trim()) ? true : undefined}
          className="h-14 w-full rounded-full border border-border-strong bg-surface pr-14 pl-4 text-body font-text text-fg placeholder:text-muted"
        />
        <motion.button
          type="submit"
          aria-label={SIGN_UP.submit}
          disabled={submitting}
          aria-busy={submitting}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.94 }}
          transition={transition.stateChange}
          className="group absolute top-1.5 right-1.5 grid size-11 place-items-center rounded-full bg-primary text-on-primary transition-colors duration-150 ease-brand hover:bg-primary-hover disabled:opacity-60"
        >
          <SendIcon className="size-5 transition-transform duration-150 ease-brand group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </motion.button>
      </div>

      <div className="mt-3 flex items-start gap-2.5 text-micro font-text text-muted">
        <input
          id={`${id}-consent`}
          type="checkbox"
          name="consent"
          checked={consent}
          onChange={(event) => setConsent(event.target.checked)}
          className="mt-px size-4 shrink-0 accent-fg"
        />
        <p>
          <label htmlFor={`${id}-consent`}>{SIGN_UP.consent}</label>{' '}
          <button type="button" onClick={onOpenPrivacy} className="text-fg underline underline-offset-2">
            {SIGN_UP.privacyLink}
          </button>
          .
        </p>
      </div>

      <p
        id={`${id}-status`}
        role="status"
        className={cn(
          'mt-2.5 flex min-h-5 items-start gap-1.5 text-tag font-strong',
          status.kind === 'success' && 'text-success',
          status.kind === 'error' && 'text-danger',
        )}
      >
        {status.kind === 'success' && <CheckCircleIcon className="size-4 shrink-0" />}
        {status.kind === 'error' && <ErrorIcon className="size-4 shrink-0" />}
        {status.message}
      </p>

      <p className="mt-3 text-center text-micro font-text text-muted">{SIGN_UP.foot}</p>

      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="sr-only" />
    </form>
  );
}
