'use client';

import { AnimatePresence, motion, useAnimationControls, useReducedMotion } from 'motion/react';
import { useCallback, useEffect, useRef } from 'react';

import { CheckCircleIcon, CloseIcon, ErrorIcon, InfoIcon, UndoIcon } from '@/components/icons';
import { iconButtonClass } from '@/components/ui/button';
import { cn } from '@/lib/cn';
import { spring } from '@/lib/motion';
import { useShop } from '@/lib/shop/ShopProvider';

const MESSAGE_MS = 4000;
const UNDO_MS = 6000;

const TONE_ICON = {
  success: CheckCircleIcon,
  info: InfoIcon,
  danger: ErrorIcon,
};

/**
 * The toast stack (build spec 3.5's ink pill, with the admin UI kit's behaviour): toasts
 * rise in, a bar drains to show the time left, hovering or focusing one pauses it, and
 * they slide away when dismissed. A toast with Undo shows the undo icon and an Undo
 * button. Above dialogs (z-60), so an Undo stays reachable while the basket is open.
 */
export function Toast() {
  const { toasts, dismissToast } = useShop();
  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 bottom-3 z-60 flex flex-col items-center gap-2 px-4 pb-bottom-nav-safe"
    >
      <AnimatePresence initial={false}>
        {toasts.map((toast) => (
          <ToastItem key={toast.id} toast={toast} onDismiss={() => dismissToast(toast.id)} />
        ))}
      </AnimatePresence>
    </div>
  );
}

function ToastItem({ toast, onDismiss }) {
  const reduceMotion = useReducedMotion();
  const bar = useAnimationControls();
  const remaining = useRef(toast.undo ? UNDO_MS : MESSAGE_MS);
  const startedAt = useRef(0);
  const timer = useRef(0);
  const onDismissRef = useRef(onDismiss);

  useEffect(() => {
    onDismissRef.current = onDismiss;
  });

  const start = useCallback(() => {
    if (timer.current) return;
    startedAt.current = performance.now();
    timer.current = window.setTimeout(() => onDismissRef.current(), remaining.current);
    bar.start({ scaleX: 0, transition: { duration: remaining.current / 1000, ease: 'linear' } });
  }, [bar]);

  const pause = useCallback(() => {
    if (!timer.current) return;
    clearTimeout(timer.current);
    timer.current = 0;
    remaining.current = Math.max(0, remaining.current - (performance.now() - startedAt.current));
    bar.stop();
  }, [bar]);

  useEffect(() => {
    bar.set({ scaleX: 1 });
    start();
    return () => {
      clearTimeout(timer.current);
      timer.current = 0;
    };
  }, [bar, start]);

  const Icon = TONE_ICON[toast.tone] ?? CheckCircleIcon;

  return (
    <motion.div
      role={toast.tone === 'danger' ? 'alert' : 'status'}
      initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={reduceMotion ? { opacity: 0 } : { opacity: 0, x: 80, transition: { duration: 0.2 } }}
      transition={spring.snappy}
      onPointerEnter={pause}
      onPointerLeave={start}
      onFocus={pause}
      onBlur={start}
      className="pointer-events-auto relative flex max-w-full items-center gap-2 overflow-hidden rounded-full bg-ink py-1 pr-1 pl-2 text-body font-strong text-on-ink shadow-pop"
    >
      {toast.undo ? (
        <motion.span
          initial={{ rotate: -120, opacity: 0 }}
          animate={{ rotate: 0, opacity: 1 }}
          transition={spring.snappy}
          className="grid size-8 shrink-0 place-items-center rounded-full bg-ink-hover"
        >
          <UndoIcon className="size-5" />
        </motion.span>
      ) : (
        <Icon className="ml-1 size-5 shrink-0 text-primary" />
      )}
      <span className="min-w-0 truncate">{toast.text}</span>
      {toast.undo ? (
        <button
          type="button"
          onClick={() => {
            toast.undo();
            onDismiss();
          }}
          className="pressable inline-flex h-11 items-center rounded-full px-3 text-primary underline underline-offset-4 hover:bg-ink-hover"
        >
          Undo
        </button>
      ) : null}
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss message"
        className={iconButtonClass({ round: true, className: 'text-on-ink hover:bg-ink-hover [&_svg]:size-5' })}
      >
        <CloseIcon />
      </button>
      <motion.span
        aria-hidden="true"
        animate={bar}
        style={{ originX: 0 }}
        className={cn('absolute inset-x-0 bottom-0 h-0.75', toast.undo ? 'bg-primary' : 'bg-on-ink/30')}
      />
    </motion.div>
  );
}
