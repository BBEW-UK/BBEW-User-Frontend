'use client';

import { useSyncExternalStore } from 'react';

const subscribe = () => () => {};
const getYear = () => new Date().getFullYear();
const getServerYear = () => null;

/**
 * This year, for copyright lines. Read in the browser only: the server render (and the
 * prerendered page) leaves it empty, so no date is read during render (AGENTS.md).
 */
export function CurrentYear() {
  return useSyncExternalStore(subscribe, getYear, getServerYear);
}
