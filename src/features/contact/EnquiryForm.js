'use client';

import { motion } from 'motion/react';
import { useId, useLayoutEffect, useState } from 'react';

import { CheckCircleIcon, ErrorIcon, KeyboardArrowDownIcon } from '@/components/icons';
import { errorMessage, fieldErrors } from '@/lib/api/errors';
import { cn } from '@/lib/cn';
import { ENQUIRY_MAX_LENGTH, normaliseEnquiry, validateEnquiry } from '@/lib/enquiry';
import { entrance, transition } from '@/lib/motion';
import { contactService } from '@/lib/services/contact';

import { COPY, FIELDS, REQUEST_TYPES } from './content';

const EMPTY = {
  firstName: '',
  lastName: '',
  businessName: '',
  phone: '',
  email: '',
  requestType: REQUEST_TYPES[0],
  message: '',
};

const IDLE = { kind: 'idle', message: '' };

/* Controls are 44px for touch; with a mouse on a wide screen they take the draft's 34px. */
const FIELD_HEIGHT = 'h-11 xl:pointer-fine:h-8.5';

const CONTROL =
  'w-full rounded-sm border-line bg-surface px-3.5 text-body font-text text-fg placeholder:text-muted';

/**
 * "Place an order or make an enquiry" (draft page 3): the fields, a divider, the side
 * card passed in as `aside`, and Send Enquiry under the fields. From xl it is the
 * draft's three columns; below, fields, button and side card stack.
 *
 * The draft shows no error or success state, so errors are a line under each field
 * (icon and text) and the result is a line beside the button.
 *
 * @param {{ aside: import('react').ReactNode, delay: number }} props
 */
export function EnquiryForm({ aside, delay }) {
  const id = useId();
  const formId = `${id}-form`;
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(IDLE);
  const submitting = status.kind === 'submitting';

  // Activity keeps this route mounted while hidden; clear the result line when it hides.
  useLayoutEffect(() => () => setStatus(IDLE), []);

  function update(name, value) {
    setValues((current) => ({ ...current, [name]: value }));
    if (errors[name]) setErrors((current) => ({ ...current, [name]: undefined }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (submitting) return;
    const form = event.currentTarget;
    const found = validateEnquiry(values);
    setErrors(found);
    const first = FIELDS.find((field) => found[field.name]);
    if (first) {
      setStatus(IDLE);
      form.elements.namedItem(first.name)?.focus();
      return;
    }

    setStatus({ kind: 'submitting', message: '' });
    try {
      await contactService.sendEnquiry(normaliseEnquiry(values));
      setValues(EMPTY);
      setStatus({
        kind: 'success',
        message: `Thanks, ${values.firstName.trim()}. We have your enquiry and will get back to you soon.`,
      });
    } catch (error) {
      const server = fieldErrors(error);
      if (Object.keys(server).length > 0) setErrors(server);
      setStatus({ kind: 'error', message: errorMessage(error) });
    }
  }

  return (
    <div className="mt-4 grid gap-y-6 xl:grid-cols-contact xl:gap-x-10 xl:gap-y-3.5 xl:short:mt-2.5 xl:short:gap-y-2.5">
      <form
        id={formId}
        noValidate
        onSubmit={handleSubmit}
        aria-label="Enquiry"
        className="grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2 xl:short:gap-y-2 xl:col-start-1 xl:row-start-1"
      >
        {FIELDS.map((field, i) => {
          const fieldId = `${id}-${field.name}`;
          const errorId = `${fieldId}-error`;
          const error = errors[field.name];
          const shared = {
            id: fieldId,
            name: field.name,
            value: values[field.name],
            onChange: (event) => update(field.name, event.target.value),
            'aria-invalid': error ? true : undefined,
            'aria-describedby': error ? errorId : undefined,
            'aria-required': field.optional || field.kind === 'select' ? undefined : true,
            maxLength: ENQUIRY_MAX_LENGTH[field.name],
          };
          const outline = error ? 'border-danger' : 'border-fg';

          return (
            <motion.div
              key={field.name}
              className={cn(!field.half && 'sm:col-span-2')}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...entrance.item, delay: delay + i * 0.06 }}
            >
              <label htmlFor={fieldId} className="block text-h6">
                {field.label}
              </label>

              {field.kind === 'select' ? (
                <div className="relative">
                  <select {...shared} className={cn(CONTROL, outline, FIELD_HEIGHT, 'appearance-none pr-11')}>
                    {REQUEST_TYPES.map((type) => (
                      <option key={type}>{type}</option>
                    ))}
                  </select>
                  <KeyboardArrowDownIcon className="pointer-events-none absolute top-1/2 right-3 size-6 -translate-y-1/2" />
                </div>
              ) : field.kind === 'textarea' ? (
                <textarea
                  {...shared}
                  rows={2}
                  placeholder={field.placeholder}
                  className={cn(CONTROL, outline, 'block min-h-24 resize-y py-2.5 xl:min-h-15.5 xl:short:py-1.5')}
                />
              ) : (
                <input
                  {...shared}
                  type={field.type ?? 'text'}
                  inputMode={field.type === 'tel' ? 'tel' : field.type === 'email' ? 'email' : undefined}
                  autoComplete={field.autoComplete}
                  spellCheck={field.type === 'email' ? false : undefined}
                  placeholder={field.placeholder}
                  className={cn(CONTROL, outline, FIELD_HEIGHT)}
                />
              )}

              {error && (
                <p id={errorId} className="mt-1 flex items-center gap-1 text-xsmall font-text text-danger">
                  <ErrorIcon className="size-4 shrink-0" />
                  {error}
                </p>
              )}
            </motion.div>
          );
        })}
      </form>

      {/* Divider between the fields and the side card, drawn top to bottom */}
      <motion.span
        aria-hidden="true"
        className="hidden origin-top border-l-line border-fg xl:col-start-2 xl:row-start-1 xl:block"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ ...entrance.shape, delay: delay + 0.2 }}
      />

      <motion.div
        className="flex flex-col items-start gap-3 sm:flex-row sm:items-center xl:col-start-1 xl:row-start-2"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...entrance.item, delay: delay + FIELDS.length * 0.06 }}
      >
        <motion.button
          type="submit"
          form={formId}
          disabled={submitting}
          aria-busy={submitting}
          whileTap={{ scale: 0.97 }}
          transition={transition.stateChange}
          className="h-11 w-full shrink-0 rounded-full xl:pointer-fine:h-8.5 border-line border-fg bg-primary px-8 text-button text-on-primary uppercase transition-colors duration-150 ease-brand hover:bg-primary-hover disabled:opacity-60 sm:w-80.5"
        >
          {submitting ? COPY.sending : COPY.send}
        </motion.button>

        <p
          role="status"
          className={cn(
            'flex items-center gap-1.5 text-small font-text',
            status.kind === 'success' && 'text-success',
            status.kind === 'error' && 'text-danger',
          )}
        >
          {status.kind === 'success' && <CheckCircleIcon className="size-5 shrink-0" />}
          {status.kind === 'error' && <ErrorIcon className="size-5 shrink-0" />}
          {status.message}
        </p>
      </motion.div>

      <div className="xl:col-start-3 xl:row-start-1">{aside}</div>
    </div>
  );
}
