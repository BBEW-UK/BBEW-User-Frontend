'use client';

import { useEffect } from 'react';

const PRESSABLE = 'button, a[href], [role="button"], [role="tab"], summary';

/**
 * Keyboard half of the press feedback (the `pressable` utility in globals.css): Enter
 * and Space don't trigger :active, so while one is held on a control this sets
 * data-pressed="true" on it, and clears it on release or blur. Mounted once in
 * app/providers.js, so every control gets it without its own handlers.
 */
export function PressFeedback() {
  useEffect(() => {
    let pressed = null;
    const release = () => {
      if (pressed) pressed.dataset.pressed = 'false';
      pressed = null;
    };
    const onKeyDown = (event) => {
      if ((event.key !== 'Enter' && event.key !== ' ') || event.repeat) return;
      const target = event.target instanceof Element ? event.target.closest(PRESSABLE) : null;
      if (!target || target !== event.target) return;
      release();
      pressed = target;
      target.dataset.pressed = 'true';
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('keyup', release);
    document.addEventListener('focusout', release);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('keyup', release);
      document.removeEventListener('focusout', release);
    };
  }, []);
  return null;
}
