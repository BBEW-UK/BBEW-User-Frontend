'use client';

import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';

import { CheckIcon, KeyboardArrowDownIcon } from '@/components/icons';
import { cn } from '@/lib/cn';
import { useIsDesktop } from '@/lib/hooks/useMediaQuery';
import { duration, spring } from '@/lib/motion';

const noopSubscribe = () => () => {};
const stop = (event) => event.stopPropagation();
/**
 * React events bubble out of a portal to the component's ancestors. The list stops them,
 * so a press on an option never reaches a card, a row or a dialog around the dropdown.
 */
const isolate = { onClick: stop, onPointerDown: stop, onMouseDown: stop, onTouchStart: stop, onKeyDown: stop };
const LIST_MAX_HEIGHT = 320;
const GAP = 6;
const EDGE = 8;

/** Trigger looks: `field` for forms (as in the admin), `toolbar` for the listing's filter row. */
const TRIGGER = {
  field: 'h-11 rounded-md border-border-strong pr-10 pl-3 text-body',
  toolbar: 'h-11 rounded-xl border-border pr-10 pl-3.5 text-body font-strong hover:bg-surface-hover',
};

/**
 * Single-choice dropdown, ported from the admin UI kit (BBEW-Admin-Frontend
 * src/components/ui/Select.js) so both apps behave alike: a floating list from `lg`
 * (border, shadow-pop, springs open from the trigger, flips above it when there's more
 * room there) and a bottom sheet on phones and tablets. The chevron turns while it's open
 * and the chosen option carries a tick.
 *
 * A drop-in for a controlled native select: `onChange` receives an event-like
 * `{ target: { value, name } }`. Label it with a <label htmlFor={id}>, aria-label or
 * aria-labelledby; `title` heads the phone sheet (defaults to the aria-label).
 *
 * Accessibility follows the WAI-ARIA "select-only combobox": focus stays on the trigger
 * (so dialog focus traps keep working); arrows, Home/End, Page Up/Down, Enter, Space,
 * Escape and type-to-find move through the options via aria-activedescendant.
 *
 * @typedef {{ value: string, label: string, disabled?: boolean }} SelectOption
 * @param {{ options: SelectOption[], value: string, onChange?: (event: { target: { value: string, name?: string } }) => void,
 *   variant?: 'field' | 'toolbar', disabled?: boolean, title?: string, name?: string,
 *   className?: string, id?: string, 'aria-label'?: string, 'aria-labelledby'?: string }} props
 */
export function Select({ options, value, onChange, variant = 'field', disabled = false, title, name, className, id: idProp, ...aria }) {
  const autoId = useId();
  const id = idProp ?? autoId;
  const listId = `${id}-list`;
  const triggerRef = useRef(null);
  const listRef = useRef(null);

  const isDesktop = useIsDesktop();
  const reduceMotion = useReducedMotion();
  const mounted = useSyncExternalStore(noopSubscribe, () => true, () => false);

  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const [place, setPlace] = useState(null);
  const typed = useRef({ text: '', at: 0 });
  // Enter and Space are handled on keydown; the click the button fires for them is skipped.
  const keyClick = useRef(false);

  const selectedIndex = options.findIndex((o) => o.value === value);
  const selected = options[selectedIndex];
  // Like a native select, an unknown value shows the first option.
  const shown = selected ?? options[0];
  const isPlaceholder = !selected || selected.disabled;
  const sheet = !isDesktop;

  // Hidden by <Activity> (cacheComponents) or unmounted: close.
  useLayoutEffect(() => () => setOpen(false), []);

  const enabledFrom = useCallback(
    (start, step) => {
      for (let i = start; i >= 0 && i < options.length; i += step) if (!options[i].disabled) return i;
      return -1;
    },
    [options],
  );

  function openList(at) {
    if (disabled) return;
    const start = at ?? (selected && !selected.disabled ? selectedIndex : enabledFrom(0, 1));
    setActive(start);
    setOpen(true);
  }

  const close = useCallback(() => setOpen(false), []);

  function choose(index) {
    const option = options[index];
    if (!option || option.disabled) return;
    setOpen(false);
    triggerRef.current?.focus();
    if (option.value !== value) onChange?.({ target: { value: option.value, name }, currentTarget: { value: option.value, name } });
  }

  /** Type-to-find: letters typed within half a second build one search (`now` is the key event's time). */
  function findTyped(key, now) {
    const text = now - typed.current.at < 500 ? typed.current.text + key.toLowerCase() : key.toLowerCase();
    typed.current = { text, at: now };
    const from = open ? active : selectedIndex;
    const order = [...options.keys()].map((_, k) => (from + (text.length === 1 ? 1 : 0) + k + options.length) % options.length);
    return order.find((i) => !options[i].disabled && options[i].label.trim().toLowerCase().startsWith(text)) ?? -1;
  }

  function onKeyDown(event) {
    const { key } = event;
    if (key === 'Enter' || key === ' ') keyClick.current = true;
    if (!open) {
      if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(key)) {
        event.preventDefault();
        openList();
      } else if (key === 'Home' || key === 'End') {
        event.preventDefault();
        openList(key === 'Home' ? enabledFrom(0, 1) : enabledFrom(options.length - 1, -1));
      } else if (key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
        const match = findTyped(key, event.timeStamp);
        if (match >= 0) openList(match);
      }
      return;
    }
    const move = (index) => {
      event.preventDefault();
      if (index >= 0) setActive(index);
    };
    switch (key) {
      case 'ArrowDown':
        return move(enabledFrom(active + 1, 1));
      case 'ArrowUp':
        if (event.altKey) {
          event.preventDefault();
          return choose(active);
        }
        return move(enabledFrom(active - 1, -1));
      case 'Home':
        return move(enabledFrom(0, 1));
      case 'End':
        return move(enabledFrom(options.length - 1, -1));
      case 'PageDown':
        return move(enabledFrom(Math.min(active + 10, options.length - 1), -1));
      case 'PageUp':
        return move(enabledFrom(Math.max(active - 10, 0), 1));
      case 'Enter':
        event.preventDefault();
        return choose(active);
      case ' ':
        event.preventDefault();
        if (event.timeStamp - typed.current.at < 500) return move(findTyped(key, event.timeStamp));
        return choose(active);
      case 'Tab':
        return close();
      default:
        if (key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) move(findTyped(key, event.timeStamp));
    }
  }

  // Desktop: place the list under the trigger (or above it when there's more room there)
  // and follow it while the page scrolls or resizes.
  useLayoutEffect(() => {
    if (!open || sheet) return undefined;
    function position() {
      const rect = triggerRef.current?.getBoundingClientRect();
      if (!rect) return;
      const below = window.innerHeight - rect.bottom - GAP - EDGE;
      const above = rect.top - GAP - EDGE;
      const wanted = Math.min(LIST_MAX_HEIGHT, options.length * 44 + 12);
      const up = below < wanted && above > below;
      setPlace({
        up,
        left: rect.left,
        minWidth: rect.width,
        maxWidth: Math.max(rect.width, window.innerWidth - rect.left - EDGE),
        top: up ? undefined : rect.bottom + GAP,
        bottom: up ? window.innerHeight - rect.top + GAP : undefined,
        maxHeight: Math.max(120, Math.min(LIST_MAX_HEIGHT, up ? above : below)),
      });
    }
    position();
    const onScroll = (event) => {
      if (!listRef.current?.contains(event.target)) position();
    };
    window.addEventListener('resize', position);
    window.addEventListener('scroll', onScroll, true);
    return () => {
      window.removeEventListener('resize', position);
      window.removeEventListener('scroll', onScroll, true);
    };
  }, [open, sheet, options.length]);

  // While open: Escape closes the list before any dialog behind it sees the key, and a
  // press outside the trigger and list closes it.
  useEffect(() => {
    if (!open) return undefined;
    function onEscape(event) {
      if (event.key !== 'Escape') return;
      event.stopPropagation();
      event.preventDefault();
      setOpen(false);
      triggerRef.current?.focus();
    }
    function onPointerDown(event) {
      if (triggerRef.current?.contains(event.target) || listRef.current?.contains(event.target)) return;
      setOpen(false);
    }
    window.addEventListener('keydown', onEscape, true);
    document.addEventListener('pointerdown', onPointerDown, true);
    return () => {
      window.removeEventListener('keydown', onEscape, true);
      document.removeEventListener('pointerdown', onPointerDown, true);
    };
  }, [open]);

  // Phone sheet: keep the page behind still (the same lock the dialogs use).
  useEffect(() => {
    if (!open || !sheet) return undefined;
    const root = document.documentElement;
    const { overflow } = root.style;
    root.style.overflow = 'hidden';
    return () => {
      root.style.overflow = overflow;
    };
  }, [open, sheet]);

  // Keep the active option in view (on open and while moving with the keyboard).
  useLayoutEffect(() => {
    if (!open || active < 0) return;
    listRef.current?.querySelector(`[data-index="${active}"]`)?.scrollIntoView({ block: 'nearest' });
  }, [open, active, place]);

  const heading = title ?? aria['aria-label'];

  const list = (
    <ul
      ref={sheet ? undefined : listRef}
      id={listId}
      role="listbox"
      aria-label={heading}
      aria-labelledby={heading ? undefined : aria['aria-labelledby']}
      tabIndex={-1}
      className={cn('overflow-y-auto overscroll-contain p-1.5 outline-none', sheet && 'max-h-select-sheet pb-3')}
      style={sheet ? undefined : { maxHeight: place?.maxHeight }}
    >
      {options.map((option, index) => {
        const isSelected = index === selectedIndex && !option.disabled;
        return (
          <li
            key={`${option.value}-${index}`}
            id={`${id}-option-${index}`}
            data-index={index}
            role="option"
            aria-selected={isSelected}
            aria-disabled={option.disabled || undefined}
            onPointerDown={(event) => event.preventDefault()}
            onPointerMove={() => !option.disabled && active !== index && setActive(index)}
            onClick={() => choose(index)}
            className={cn(
              'flex min-h-11 cursor-pointer items-center gap-2.5 rounded-lg pr-3 pl-2.5 text-body transition-colors duration-100 select-none lg:min-h-10 lg:text-body',
              option.disabled ? 'cursor-default text-muted' : 'text-fg',
              index === active && !option.disabled && 'bg-surface-hover',
              isSelected && 'font-strong',
            )}
          >
            <CheckIcon className={cn('size-4 shrink-0 text-primary-ink', !isSelected && 'invisible')} />
            <span className="min-w-0 flex-1 break-words">{option.label}</span>
          </li>
        );
      })}
    </ul>
  );

  return (
    <>
      <div className={cn('relative', className)}>
        <button
          ref={triggerRef}
          id={id}
          type="button"
          role="combobox"
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={open ? listId : undefined}
          aria-activedescendant={open && active >= 0 ? `${id}-option-${active}` : undefined}
          disabled={disabled}
          onClick={() => {
            if (keyClick.current) {
              keyClick.current = false;
              return;
            }
            if (open) close();
            else openList();
          }}
          onKeyDown={onKeyDown}
          onKeyUp={() => {
            // The key's click (if any) has fired by the time this timer runs.
            setTimeout(() => {
              keyClick.current = false;
            });
          }}
          {...aria}
          className={cn(
            'pressable flex w-full items-center border bg-surface text-left transition-colors duration-150',
            'disabled:pointer-events-none disabled:opacity-50',
            TRIGGER[variant],
            open && 'border-fg',
          )}
        >
          <span className={cn('min-w-0 flex-1 truncate', isPlaceholder ? 'text-muted' : 'text-fg')}>{shown?.label ?? ''}</span>
        </button>
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 right-3 size-5 -translate-y-1/2 text-muted"
          initial={false}
          animate={{ rotate: open ? 180 : 0 }}
          transition={spring.snappy}
        >
          <KeyboardArrowDownIcon className="size-full" />
        </motion.span>
      </div>

      {mounted &&
        createPortal(
          <AnimatePresence>
            {open && sheet && (
              <div key="sheet" className="fixed inset-0 z-60 flex items-end" {...isolate}>
                <motion.div
                  aria-hidden="true"
                  className="absolute inset-0 bg-overlay"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: duration.modalEnter }}
                />
                <motion.div
                  ref={listRef}
                  initial={reduceMotion ? { opacity: 0 } : { y: '100%' }}
                  animate={reduceMotion ? { opacity: 1 } : { y: 0 }}
                  exit={reduceMotion ? { opacity: 0 } : { y: '100%' }}
                  transition={spring.sheet}
                  className="relative w-full rounded-t-3xl border border-border bg-surface pb-safe shadow-modal"
                >
                  <div aria-hidden="true" className="mx-auto mt-2.5 h-1.5 w-10 rounded-full bg-border-strong" />
                  {heading ? <p className="px-4 pt-3 pb-1 text-body font-strong text-muted">{heading}</p> : null}
                  {list}
                </motion.div>
              </div>
            )}
            {open && !sheet && place && (
              <motion.div
                key="popover"
                initial={{ opacity: 0, y: place.up ? 6 : -6, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: place.up ? 6 : -6, scale: 0.97, transition: { duration: duration.stateChange } }}
                transition={spring.snappy}
                {...isolate}
                className="fixed z-60 rounded-xl border border-border bg-surface shadow-pop"
                style={{
                  left: place.left,
                  top: place.top,
                  bottom: place.bottom,
                  minWidth: place.minWidth,
                  maxWidth: place.maxWidth,
                  transformOrigin: place.up ? 'bottom' : 'top',
                }}
              >
                {list}
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
}
