'use client';

import { motion } from 'motion/react';
import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';

import {
  CheckCircleIcon,
  CheckIcon,
  ErrorIcon,
  HelpIcon,
  Package2Icon,
  RequestQuoteIcon,
  SendIcon,
} from '@/components/icons';
import { errorMessage, fieldErrors } from '@/lib/api/errors';
import { cn } from '@/lib/cn';
import {
  DEFAULT_REQUEST_TYPE,
  ENQUIRY_MAX_LENGTH,
  NO_CONTACT_ERROR,
  normaliseEnquiry,
  validateEnquiry,
} from '@/lib/enquiry';
import { transition } from '@/lib/motion';
import { revealField } from '@/lib/revealField';
import { contactService } from '@/lib/services/contact';

import { ENQUIRY_ANCHOR, FORM, INTENTS } from './content';
import { SplashButton } from './SplashButton';

const INTENT_ICONS = {
  'Quote request': RequestQuoteIcon,
  'Product or order help': Package2Icon,
  'General enquiry': HelpIcon,
};

const EMPTY = { requestType: '', name: '', email: '', phone: '', message: '' };
const IDLE = { kind: 'idle', message: '' };

/** Fields in the order they appear, for focusing the first one with an error. */
const ORDER = ['name', 'email', 'phone', 'message'];

const CONTROL =
  'w-full rounded-md border bg-surface px-3.5 text-body font-text text-fg transition-colors duration-150 ease-brand placeholder:text-muted hover:border-fg';

/**
 * The contact form (docs/bbew-contact.html): three starting points, an optional name,
 * email and phone as separate fields (at least one needed), a few details, and Send to the
 * BBEW team. Choosing a starting point
 * changes the hint under the options and the message placeholder; sending without one
 * files the enquiry as a general enquiry.
 *
 * Errors show under each field (icon and text), the result under the button.
 */
export function EnquiryForm() {
  const id = useId();
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(IDLE);
  const submitting = status.kind === 'submitting';
  const intent = INTENTS.find((option) => option.type === values.requestType);
  // Neither email nor phone given: one message under both fields, and both marked invalid.
  const noContact = errors.email === NO_CONTACT_ERROR;
  const contactNote = `${id}-contact-note`;

  // Activity keeps this route mounted while hidden; clear the result line when it hides.
  useLayoutEffect(() => () => setStatus(IDLE), []);

  // Arriving at /contact#enquiry (e.g. "Ask the team about a product") puts the cursor in
  // the name field. A frame later, so it lands after the router's own scroll.
  const formRef = useRef(null);
  useEffect(() => {
    let frame = 0;
    function check() {
      if (window.location.hash !== `#${ENQUIRY_ANCHOR}`) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => revealField(formRef.current?.elements.namedItem('name')));
    }
    check();
    window.addEventListener('hashchange', check);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('hashchange', check);
    };
  }, []);

  function update(name, value) {
    setValues((current) => ({ ...current, [name]: value }));
    // Typing either contact field answers "enter an email address or a phone number".
    const clearsNoContact = noContact && (name === 'email' || name === 'phone');
    if (errors[name] || clearsNoContact) {
      setErrors((current) => ({
        ...current,
        [name]: undefined,
        ...(clearsNoContact && { email: undefined }),
      }));
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (submitting) return;
    const form = event.currentTarget;
    // Bots fill the hidden field; people never see it.
    if (form.elements.namedItem('website')?.value) return;

    const enquiry = { ...values, requestType: values.requestType || DEFAULT_REQUEST_TYPE };
    const found = validateEnquiry(enquiry);
    setErrors(found);
    const first = ORDER.find((name) => found[name]);
    if (first) {
      setStatus(IDLE);
      form.elements.namedItem(first)?.focus();
      return;
    }

    setStatus({ kind: 'submitting', message: '' });
    try {
      await contactService.sendEnquiry(normaliseEnquiry(enquiry));
      const name = values.name.trim();
      setValues(EMPTY);
      setStatus({
        kind: 'success',
        message: `Thanks${name ? `, ${name}` : ''}. Your message is with the BBEW team and we’ll get back to you soon.`,
      });
    } catch (error) {
      const server = fieldErrors(error);
      if (Object.keys(server).length > 0) setErrors(server);
      setStatus({ kind: 'error', message: errorMessage(error) });
    }
  }

  /** Props shared by the text fields. */
  function field(name, { describedBy, className } = {}) {
    const error = errors[name];
    // With neither email nor phone, both are marked: either one fixes it.
    const invalid = Boolean(error) || (noContact && (name === 'email' || name === 'phone'));
    return {
      id: `${id}-${name}`,
      name,
      value: values[name],
      onChange: (event) => update(name, event.target.value),
      maxLength: ENQUIRY_MAX_LENGTH[name],
      'aria-invalid': invalid ? true : undefined,
      'aria-describedby': [describedBy, error && `${id}-${name}-error`].filter(Boolean).join(' ') || undefined,
      className: cn(CONTROL, invalid ? 'border-danger' : 'border-border-strong', className),
    };
  }

  return (
    <form
      ref={formRef}
      id={ENQUIRY_ANCHOR}
      noValidate
      onSubmit={handleSubmit}
      aria-label="Enquiry"
      className="grid scroll-mt-28 gap-4"
    >
      <fieldset className="min-w-0">
        <legend className="mb-3 text-h6">{FORM.legend}</legend>
        <div className="grid gap-1.5 sm:grid-cols-3 sm:gap-2.5">
          {INTENTS.map((option) => {
            const Icon = INTENT_ICONS[option.type];
            const pressed = values.requestType === option.type;
            return (
              <motion.button
                key={option.type}
                type="button"
                aria-pressed={pressed}
                aria-describedby={`${id}-intent-hint`}
                onClick={() => update('requestType', option.type)}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.98 }}
                transition={transition.stateChange}
                className={cn(
                  'relative flex min-h-14 min-w-0 items-center gap-2.5 rounded-md border p-2.5 text-left transition-colors duration-150 ease-brand sm:min-h-19.5 sm:flex-col sm:items-start sm:justify-center sm:gap-1.5 lg:min-h-17 lg:flex-row lg:items-center lg:gap-2.5',
                  pressed ? 'border-ink bg-ink text-on-ink' : 'border-border-strong bg-surface text-fg hover:border-fg',
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    'grid size-6.5 shrink-0 place-items-center rounded-sm text-on-primary lg:size-7.5',
                    pressed ? 'bg-primary' : 'bg-primary/45',
                  )}
                >
                  <Icon className="size-4 lg:size-4.5" />
                </span>
                <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <strong className="text-micro font-strong sm:text-tag">{option.title}</strong>
                  <small className="text-micro font-text opacity-70">{option.text}</small>
                </span>
                <span
                  aria-hidden="true"
                  className={cn(
                    'grid size-4 shrink-0 place-items-center rounded-full border border-current text-primary transition duration-150 ease-brand sm:absolute sm:top-2 sm:right-2 lg:static',
                    pressed ? 'scale-100 opacity-100' : 'scale-50 opacity-0',
                  )}
                >
                  <CheckIcon className="size-3" />
                </span>
              </motion.button>
            );
          })}
        </div>
        <p id={`${id}-intent-hint`} className="mt-2 min-h-3.5 text-micro font-text text-muted">
          {intent?.hint ?? FORM.hint}
        </p>
      </fieldset>

      <div className="flex min-w-0 flex-col gap-1.5">
        <label htmlFor={`${id}-name`} className="text-h6">
          {FORM.name} <span className="font-text text-muted">{FORM.optional}</span>
        </label>
        <input
          {...field('name', { className: 'h-12' })}
          type="text"
          autoComplete="name"
          placeholder={FORM.namePlaceholder}
        />
        <FieldError id={`${id}-name-error`} message={errors.name} />
      </div>

      {/* Email and phone: separate fields, at least one needed (NO_CONTACT_ERROR). */}
      <div className="flex min-w-0 flex-col gap-1.5">
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="flex min-w-0 flex-col gap-1.5">
            <label htmlFor={`${id}-email`} className="text-h6">
              {FORM.email}
            </label>
            <input
              {...field('email', { describedBy: contactNote, className: 'h-12' })}
              type="email"
              inputMode="email"
              autoComplete="email"
              spellCheck={false}
              placeholder={FORM.emailPlaceholder}
            />
            {!noContact && <FieldError id={`${id}-email-error`} message={errors.email} />}
          </div>
          <div className="flex min-w-0 flex-col gap-1.5">
            <label htmlFor={`${id}-phone`} className="text-h6">
              {FORM.phone}
            </label>
            <input
              {...field('phone', { describedBy: contactNote, className: 'h-12' })}
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder={FORM.phonePlaceholder}
            />
            <FieldError id={`${id}-phone-error`} message={errors.phone} />
          </div>
        </div>
        {noContact ? (
          <FieldError id={contactNote} message={errors.email} />
        ) : (
          <p id={contactNote} className="text-micro font-text text-muted">
            {FORM.contactHint}
          </p>
        )}
      </div>

      <div className="flex min-w-0 flex-col gap-1.5">
        <label htmlFor={`${id}-message`} className="text-h6">
          {FORM.message} <span className="text-primary-ink">*</span>
        </label>
        <textarea
          {...field('message', {
            describedBy: `${id}-message-hint`,
            className: 'block min-h-30 resize-y py-3 lg:min-h-28',
          })}
          aria-required="true"
          rows={4}
          placeholder={intent?.placeholder ?? FORM.messagePlaceholder}
        />
        {errors.message ? (
          <FieldError id={`${id}-message-error`} message={errors.message} />
        ) : (
          <p id={`${id}-message-hint`} className="text-micro font-text text-muted">
            {FORM.messageHint}
          </p>
        )}
      </div>

      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="sr-only" />

      <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
        <SplashButton
          type="submit"
          disabled={submitting}
          aria-busy={submitting}
          whileHover={{ y: -3 }}
          whileTap={{ scale: 0.98 }}
          transition={transition.stateChange}
          className="group inline-flex h-13.5 w-full items-center justify-center gap-3 rounded-md px-5.5 text-button disabled:opacity-60 sm:w-auto sm:min-w-58.75"
        >
          {submitting ? FORM.sending : FORM.send}
          <SendIcon className="size-4.5 transition-transform duration-150 ease-brand group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </SplashButton>
        <p className="flex w-full items-center justify-center gap-1.5 text-micro font-text text-muted sm:w-auto sm:max-w-57.5 sm:justify-start">
          <span
            aria-hidden="true"
            className="grid size-4 shrink-0 place-items-center rounded-full bg-success-soft text-success"
          >
            <CheckIcon className="size-3" />
          </span>
          {FORM.note}
        </p>
      </div>

      <p
        role="status"
        className={cn(
          'flex min-h-4.5 items-start gap-1.5 text-tag font-text',
          status.kind === 'success' && 'text-success',
          status.kind === 'error' && 'text-danger',
        )}
      >
        {status.kind === 'success' && <CheckCircleIcon className="size-4.5 shrink-0" />}
        {status.kind === 'error' && <ErrorIcon className="size-4.5 shrink-0" />}
        {status.message}
      </p>
    </form>
  );
}

/** @param {{ id: string, message?: string }} props */
function FieldError({ id, message }) {
  if (!message) return null;
  return (
    <p id={id} className="flex items-center gap-1 text-tag font-text text-danger">
      <ErrorIcon className="size-4 shrink-0" />
      {message}
    </p>
  );
}
