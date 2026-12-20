'use client';

import { motion } from 'motion/react';
import { useId, useLayoutEffect, useState } from 'react';

import { NorthEastIcon, NotificationsIcon } from '@/components/icons';
import { ApiNotAvailableError, errorMessage } from '@/lib/api/errors';
import { cn } from '@/lib/cn';
import { entrance, transition } from '@/lib/motion';
import { launchService } from '@/lib/services/launch';

import { COPY } from './content';

const IDLE = { kind: 'idle', message: '' };

/**
 * "Get Launch Updates": bell, title, note, then the email field and round submit button
 * (draft page 2). The draft has no success or error state, so the result is one line of
 * text under the field (docs/design-system.md#departures-from-the-designs).
 *
 * @param {{ delay: number }} props  When the block starts its entrance, in seconds.
 */
export function LaunchUpdatesForm({ delay }) {
  const id = useId();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState(IDLE);
  const submitting = status.kind === 'submitting';

  // Activity keeps this route mounted while hidden; clear the result line when it hides.
  useLayoutEffect(() => () => setStatus(IDLE), []);

  async function handleSubmit(event) {
    event.preventDefault();
    if (submitting) return;
    setStatus({ kind: 'submitting', message: '' });
    try {
      await launchService.subscribe({ email: email.trim() });
      setEmail('');
      setStatus({ kind: 'success', message: 'Thanks. We will email you when our online store goes live.' });
    } catch (error) {
      const message =
        error instanceof ApiNotAvailableError
          ? 'Launch updates are not open yet. Please try again soon.'
          : errorMessage(error);
      setStatus({ kind: 'error', message });
    }
  }

  return (
    <motion.div
      className="flex w-full flex-col items-center"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ ...entrance.item, delay }}
    >
      <h2 id={`${id}-title`} className="flex items-center gap-1 font-cs-text text-cs-label font-normal">
        <motion.span
          className="origin-top"
          animate={{ rotate: [0, 16, -14, 10, -6, 0] }}
          transition={{ duration: 0.9, ease: 'easeInOut', delay: delay + 0.6, repeat: Infinity, repeatDelay: 5 }}
        >
          <NotificationsIcon className="size-5" />
        </motion.span>
        {COPY.updatesTitle}
      </h2>
      <p id={`${id}-note`} className="text-micro">
        {COPY.updatesNote}
      </p>

      <form onSubmit={handleSubmit} aria-labelledby={`${id}-title`} className="relative mt-1.5 flex w-full max-w-86.5 items-center gap-1">
        <input
          type="email"
          name="email"
          required
          autoComplete="email"
          inputMode="email"
          spellCheck={false}
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder={COPY.emailPlaceholder}
          aria-labelledby={`${id}-title`}
          aria-describedby={`${id}-note ${id}-status`}
          className="glass-bright h-11 min-w-0 flex-1 rounded-full border-line border-fg px-4 text-body font-normal text-fg shadow-glass placeholder:text-muted"
        />
        <motion.button
          type="submit"
          aria-label="Sign up for launch updates"
          disabled={submitting}
          aria-busy={submitting}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.94 }}
          transition={transition.stateChange}
          className="group grid size-11 shrink-0 place-items-center rounded-full border-line border-fg bg-primary text-on-primary transition-colors duration-150 ease-brand hover:bg-primary-hover disabled:opacity-60"
        >
          <NorthEastIcon className="size-4.5 transition-transform duration-150 ease-brand group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </motion.button>

        <p
          id={`${id}-status`}
          role="status"
          className={cn(
            'absolute inset-x-0 top-full mt-2 text-xsmall font-text',
            status.kind === 'success' && 'text-success',
            status.kind === 'error' && 'text-danger',
          )}
        >
          {status.message}
        </p>
      </form>
    </motion.div>
  );
}
