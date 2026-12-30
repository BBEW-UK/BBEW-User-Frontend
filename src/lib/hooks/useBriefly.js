'use client';

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';

/**
 * A flag that turns on and switches itself off after `ms`, for short confirmations such
 * as an Add button showing a tick. Resets when the page is hidden by navigation
 * (Activity), like other transient UI.
 *
 * @param {number} [ms]
 * @returns {[boolean, () => void]}
 */
export function useBriefly(ms = 1400) {
  const [on, setOn] = useState(false);
  const timer = useRef(0);

  const trigger = useCallback(() => {
    clearTimeout(timer.current);
    setOn(true);
    timer.current = window.setTimeout(() => setOn(false), ms);
  }, [ms]);

  useEffect(() => () => clearTimeout(timer.current), []);
  useLayoutEffect(() => () => setOn(false), []);

  return [on, trigger];
}
