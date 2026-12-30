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
 * Springs shared with the admin UI kit (BBEW-Admin-Frontend src/lib/motion.js), so both
 * apps feel like one system. See docs/design-system.md#interaction-patterns.
 */
export const spring = {
  /** Snappy UI feedback: tab indicators, toggles, icon swaps, toasts. */
  snappy: { type: 'spring', stiffness: 500, damping: 38, mass: 0.8 },
  /** Layout changes: expanding cards, sorting, list reflow. */
  layout: { type: 'spring', stiffness: 380, damping: 34 },
  /** Soft follow: magnetic buttons. */
  soft: { type: 'spring', stiffness: 220, damping: 18, mass: 0.6 },
  /** Sheets, drawers and dialogs. */
  sheet: { type: 'spring', stiffness: 420, damping: 40 },
};

/**
 * Direction-aware slide for content that changes left or right (tabs, steppers). Use
 * with <AnimatePresence custom={direction}> and variants={slideVariants}.
 */
export const slideVariants = {
  enter: (direction) => ({ x: direction >= 0 ? 48 : -48, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (direction) => ({ x: direction >= 0 ? -48 : 48, opacity: 0 }),
};

/** Rows entering and leaving a list (basket lines, undo delete). */
export const listItemVariants = {
  initial: { opacity: 0, height: 0 },
  animate: { opacity: 1, height: 'auto' },
  exit: { opacity: 0, height: 0, x: -40 },
};
