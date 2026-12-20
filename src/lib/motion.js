/**
 * Motion presets from the Stitch design system (docs/design-system.md#motion).
 * Restrained: 150–260ms, one easing curve, and only transform, opacity and colour are
 * animated. MotionConfig reducedMotion="user" (app/providers.js) honours the OS setting.
 */

/** cubic-bezier(0.22, 1, 0.36, 1): drawers, mega menus, modals. Same as --ease-brand. */
export const ease = {
  brand: [0.22, 1, 0.36, 1],
  out: [0, 0, 0.58, 1],
};

/** Seconds, for motion/react. CSS uses duration-150, duration-180 and so on. */
export const duration = {
  /** State changes: hover fills, toggles, colour changes. */
  stateChange: 0.15,
  /** Hover menus and the category mega menu. */
  hoverMenu: 0.18,
  /** Modals (Quick Order, dialogs). */
  modalEnter: 0.22,
  /** Drawers (basket, mobile menu, filters). */
  drawerEnter: 0.26,
};

export const transition = {
  stateChange: { duration: duration.stateChange, ease: ease.out },
  hoverMenu: { duration: duration.hoverMenu, ease: ease.brand },
  modalEnter: { duration: duration.modalEnter, ease: ease.brand },
  drawerEnter: { duration: duration.drawerEnter, ease: ease.brand },
};

/** Product images scale this much on hover (Stitch). */
export const IMAGE_HOVER_SCALE = 1.03;

/**
 * Page entrance choreography (coming soon page). Longer than the UI presets above
 * because it plays once, on arrival, and moves large elements. Still transform and
 * opacity only, on the brand curve; reduced motion keeps the fades and drops the moves.
 */
export const entrance = {
  /** One element arriving (text blocks, controls). */
  item: { duration: 0.7, ease: ease.brand },
  /** Large decorative shapes. */
  shape: { duration: 1.4, ease: ease.brand },
  /** Delay between siblings in a staggered group, in seconds. */
  stagger: 0.08,
};
