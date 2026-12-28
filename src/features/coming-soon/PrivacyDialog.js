'use client';

import { forwardRef, useImperativeHandle, useLayoutEffect, useRef } from 'react';

import { CloseIcon } from '@/components/icons';
import { cn } from '@/lib/cn';

import { PRIVACY } from './content';
import { BUTTON_STYLES, Eyebrow } from './parts';

/**
 * The privacy note (docs/bbew-coming-soon.html), a native modal dialog: Escape, the
 * close buttons and a click on the backdrop close it. Open it with ref.current.open().
 */
export const PrivacyDialog = forwardRef(function PrivacyDialog(_, ref) {
  const dialogRef = useRef(null);

  useImperativeHandle(ref, () => ({ open: () => dialogRef.current?.showModal() }), []);

  // Activity keeps this route mounted while hidden; close the dialog when it hides.
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    return () => dialog?.close();
  }, []);

  const close = () => dialogRef.current?.close();

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="privacy-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
      className="m-auto w-full max-w-135 rounded-xl border border-border bg-panel-warm p-0 text-fg shadow-modal backdrop:bg-overlay"
    >
      <div className="relative p-6 sm:p-8">
        <button
          type="button"
          onClick={close}
          aria-label={PRIVACY.closeLabel}
          className="absolute top-3 right-3 grid size-11 place-items-center rounded-full border border-border-strong transition-colors duration-150 ease-brand hover:bg-surface-hover"
        >
          <CloseIcon className="size-5.5" />
        </button>
        <Eyebrow className="mb-4 pr-12">{PRIVACY.eyebrow}</Eyebrow>
        <h2 id="privacy-title" className="mb-4 pr-6 text-h2 tracking-tight">
          {PRIVACY.title}
        </h2>
        {PRIVACY.paragraphs.map((text) => (
          <p key={text} className="mb-4 text-small font-text">
            {text}
          </p>
        ))}
        <button type="button" onClick={close} className={cn(BUTTON_STYLES.ink, 'mt-1.5')}>
          {PRIVACY.close}
        </button>
      </div>
    </dialog>
  );
});
