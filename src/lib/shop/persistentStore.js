/**
 * A value kept in localStorage that React reads through useSyncExternalStore: the server
 * and the first hydration pass see `fallback`, the browser then sees the saved value, and
 * other tabs stay in step through the `storage` event. Only shopping state lives here
 * (basket, job name, compare list); never tokens or anything from the session.
 *
 * @template T
 * @param {string} key
 * @param {T} fallback
 * @param {(value: unknown) => T} sanitise  Turns whatever was saved into a valid value.
 */
export function persistentStore(key, fallback, sanitise) {
  let raw;
  let cache = fallback;
  let memoryOnly = false;
  const listeners = new Set();

  function get() {
    if (memoryOnly) return cache;
    let next = null;
    try {
      next = localStorage.getItem(key);
    } catch {
      memoryOnly = true;
      return cache;
    }
    if (next !== raw) {
      raw = next;
      try {
        cache = next === null ? fallback : sanitise(JSON.parse(next));
      } catch {
        cache = fallback;
      }
    }
    return cache;
  }

  /** @param {T | ((current: T) => T)} update */
  function set(update) {
    const value = typeof update === 'function' ? update(get()) : update;
    cache = value;
    raw = JSON.stringify(value);
    try {
      localStorage.setItem(key, raw);
    } catch {
      // Storage refused (private mode, quota): keep the value for this page only.
      memoryOnly = true;
    }
    for (const listener of listeners) listener();
  }

  function subscribe(listener) {
    listeners.add(listener);
    const onStorage = (event) => {
      if (event.key === key) listener();
    };
    window.addEventListener('storage', onStorage);
    return () => {
      listeners.delete(listener);
      window.removeEventListener('storage', onStorage);
    };
  }

  return { get, set, subscribe, getServer: () => fallback };
}
