'use client';

import { AnimatePresence, motion, useDragControls, useReducedMotion } from 'motion/react';
import { createContext, use, useEffect, useLayoutEffect, useRef, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';

import { CloseIcon } from '@/components/icons';
import { cn } from '@/lib/cn';
import { useMediaQuery } from '@/lib/hooks/useMediaQuery';
import { duration, spring } from '@/lib/motion';

import { iconButtonClass } from './button';

const noopSubscribe = () => () => {};

const FOCUSABLE =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/** Phones get bottom sheets; from `sm` (40rem) dialogs are centred and drawers dock right. */
const WIDE_QUERY = '(min-width: 40rem)';

const SheetContext = createContext({ sheet: false, startDrag: () => {} });

/**
 * Modal dialog, the same pattern as the admin UI kit (docs/design-system.md#interaction-patterns):
 *
 * - Phones: a bottom sheet that springs up and can be dragged down by its header to close.
 * - From `sm`: `center` and `wide` are centred panels that scale in; `drawer` slides in
 *   from the right, full height (the basket and the menu).
 * - Escape and a click on the backdrop close it; focus is trapped and given back; the
 *   page behind doesn't scroll. With reduced motion it only fades.
 * - Closes itself when its route is hidden by <Activity>, so it never comes back stale.
 *
 * @param {{ open: boolean, onClose: () => void, labelledBy: string, variant?: 'center' | 'wide' | 'drawer',
 *   className?: string, children: import('react').ReactNode }} props
 */
export function Dialog({ open, onClose, labelledBy, variant = 'center', className, children }) {
  const panelRef = useRef(null);
  const onCloseRef = useRef(onClose);
  const wide = useMediaQuery(WIDE_QUERY);
  const reduceMotion = useReducedMotion();
  const dragControls = useDragControls();
  // false during prerender and hydration, true in the browser afterwards.
  const mounted = useSyncExternalStore(noopSubscribe, () => true, () => false);

  useEffect(() => {
    onCloseRef.current = onClose;
  });

  // Route hidden by Activity (or unmounted): close.
  useLayoutEffect(() => () => onCloseRef.current?.(), []);

  useEffect(() => {
    if (!open) return undefined;
    const previouslyFocused = document.activeElement;
    const root = document.documentElement;
    const { overflow } = root.style;
    root.style.overflow = 'hidden';

    // Focus the first control, unless the dialog's content already took focus (the
    // basket's "Can't find a part?" field).
    const frame = requestAnimationFrame(() => {
      const panel = panelRef.current;
      if (!panel || panel.contains(document.activeElement)) return;
      const first = panel.querySelector('[data-autofocus]') ?? panel.querySelector(FOCUSABLE);
      (first ?? panel).focus();
    });

    function onKeyDown(event) {
      if (event.key === 'Escape') {
        event.stopPropagation();
        onCloseRef.current?.();
      }
      if (event.key === 'Tab' && panelRef.current) {
        const items = [...panelRef.current.querySelectorAll(FOCUSABLE)].filter((el) => el.offsetParent !== null);
        if (items.length === 0) return;
        const first = items[0];
        const last = items.at(-1);
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    }
    document.addEventListener('keydown', onKeyDown);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener('keydown', onKeyDown);
      root.style.overflow = overflow;
      if (previouslyFocused instanceof HTMLElement && previouslyFocused.isConnected) previouslyFocused.focus();
    };
  }, [open]);

  if (!mounted) return null;

  const sheet = !wide;
  const drawer = wide && variant === 'drawer';
  const panelMotion = reduceMotion
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } }
    : sheet
      ? { initial: { y: '100%' }, animate: { y: 0 }, exit: { y: '100%' } }
      : drawer
        ? { initial: { x: '100%' }, animate: { x: 0 }, exit: { x: '100%' } }
        : {
            initial: { opacity: 0, scale: 0.96, y: 8 },
            animate: { opacity: 1, scale: 1, y: 0 },
            exit: { opacity: 0, scale: 0.96, y: 8 },
          };

  const startDrag = (event) => {
    if (!sheet || reduceMotion || event.target.closest('button, a, input, select, textarea')) return;
    dragControls.start(event);
  };

  return createPortal(
    <AnimatePresence>
      {open ? (
        <div
          className={cn(
            'fixed inset-0 z-50 flex items-end justify-center',
            drawer ? 'sm:items-stretch sm:justify-end' : 'sm:items-center sm:p-6',
          )}
        >
          <motion.div
            aria-hidden="true"
            className="absolute inset-0 bg-overlay backdrop-blur-xs"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: duration.modalEnter }}
            onClick={() => onCloseRef.current?.()}
          />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={labelledBy}
            tabIndex={-1}
            {...panelMotion}
            transition={spring.sheet}
            drag={sheet && !reduceMotion ? 'y' : false}
            dragListener={false}
            dragControls={dragControls}
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.6 }}
            onDragEnd={(_event, info) => {
              if (info.offset.y > 120 || info.velocity.y > 600) onCloseRef.current?.();
            }}
            className={cn(
              'relative flex w-full flex-col overflow-hidden bg-surface text-fg shadow-modal outline-none',
              sheet && 'rounded-t-3xl pb-safe',
              sheet && (variant === 'drawer' ? 'h-sheet' : 'max-h-sheet'),
              !sheet && drawer && 'h-dvh max-w-120 rounded-l-3xl',
              !sheet && !drawer && 'max-h-dialog rounded-3xl',
              !sheet && variant === 'center' && 'max-w-xl',
              !sheet && variant === 'wide' && 'max-w-240',
              className,
            )}
          >
            <SheetContext value={{ sheet, startDrag }}>{children}</SheetContext>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}

/**
 * The band at the top of a dialog: title and close button (build spec 7, `.job-top`).
 * On a phone sheet it carries the drag handle, and dragging it down closes the sheet.
 *
 * @param {{ id: string, title: import('react').ReactNode, onClose: () => void, tone?: 'plain' | 'primary', children?: import('react').ReactNode }} props
 */
export function DialogHeader({ id, title, onClose, tone = 'plain', children }) {
  const { sheet, startDrag } = use(SheetContext);
  return (
    <div
      onPointerDown={startDrag}
      className={cn(
        'relative flex shrink-0 items-center justify-between gap-4 px-5 py-4 sm:px-6',
        sheet && 'touch-none pt-6',
        tone === 'primary' ? 'bg-primary text-on-primary' : 'border-b border-border',
      )}
    >
      {sheet ? (
        <span aria-hidden="true" className="absolute top-2 left-1/2 h-1.5 w-10 -translate-x-1/2 rounded-full bg-current opacity-25" />
      ) : null}
      <div className="min-w-0">
        <h2 id={id} className="text-h2 leading-none">
          {title}
        </h2>
        {children}
      </div>
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className={iconButtonClass({
          round: true,
          className: tone === 'primary' ? 'text-on-primary hover:bg-primary-hover' : undefined,
        })}
      >
        <CloseIcon />
      </button>
    </div>
  );
}
