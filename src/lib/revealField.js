/**
 * Scrolls a form field to the middle of the screen and puts the cursor in it, for links
 * that take the visitor straight to a form ("Get launch updates", "Ask the team about a
 * product"). Browser only; scrolls without animation for reduced motion.
 *
 * @param {HTMLElement | null | undefined} field
 */
export function revealField(field) {
  if (!field) return;
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  field.focus({ preventScroll: true });
  field.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'center' });
}
