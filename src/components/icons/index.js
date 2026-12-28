/**
 * Icon registry (ADR 0004). Material Symbols Outlined at weight 300, the style the
 * designs use (font-variation-settings 'FILL' 0, 'wght' 300). Each .svg import is turned
 * into a React component by SVGR (next.config.mjs): it is 1em square and uses
 * currentColor, so set its size with text-* or size-* and its colour with text-*.
 *
 * Rules:
 * - Import icons from here, never from the package directly, so the set in use stays
 *   visible in one file. Add new ones in alphabetical order.
 * - Filled variants are the `-fill.svg` files; export them with a `Filled` suffix.
 * - Icons are decorative (aria-hidden) by default. An icon-only button needs an
 *   aria-label on the button.
 *
 * Browse names at https://fonts.google.com/icons (file names use snake_case).
 *
 * Brand marks (social networks) are not in Material Symbols. They live in ./brand as
 * single-colour 24px SVGs drawn to match the designs, and follow the same rules.
 */

export { default as AddIcon } from '@material-symbols/svg-300/outlined/add.svg';
export { default as ArrowForwardIcon } from '@material-symbols/svg-300/outlined/arrow_forward.svg';
export { default as AsteriskIcon } from '@material-symbols/svg-300/outlined/asterisk.svg';
export { default as CallFilledIcon } from '@material-symbols/svg-300/outlined/call-fill.svg';
export { default as CallIcon } from '@material-symbols/svg-300/outlined/call.svg';
export { default as CheckCircleIcon } from '@material-symbols/svg-300/outlined/check_circle.svg';
export { default as CheckIcon } from '@material-symbols/svg-300/outlined/check.svg';
export { default as ChevronRightIcon } from '@material-symbols/svg-300/outlined/chevron_right.svg';
export { default as CloseIcon } from '@material-symbols/svg-300/outlined/close.svg';
export { default as DarkModeIcon } from '@material-symbols/svg-300/outlined/dark_mode.svg';
export { default as DownloadIcon } from '@material-symbols/svg-300/outlined/download.svg';
export { default as ErrorIcon } from '@material-symbols/svg-300/outlined/error.svg';
export { default as HelpIcon } from '@material-symbols/svg-300/outlined/help.svg';
export { default as HomeIcon } from '@material-symbols/svg-300/outlined/home.svg';
export { default as KeyboardArrowDownIcon } from '@material-symbols/svg-300/outlined/keyboard_arrow_down.svg';
export { default as LightModeIcon } from '@material-symbols/svg-300/outlined/light_mode.svg';
export { default as LocationOnFilledIcon } from '@material-symbols/svg-300/outlined/location_on-fill.svg';
export { default as LocationOnIcon } from '@material-symbols/svg-300/outlined/location_on.svg';
export { default as MailIcon } from '@material-symbols/svg-300/outlined/mail.svg';
export { default as MenuIcon } from '@material-symbols/svg-300/outlined/menu.svg';
export { default as NorthEastIcon } from '@material-symbols/svg-300/outlined/north_east.svg';
export { default as NotificationsIcon } from '@material-symbols/svg-300/outlined/notifications.svg';
export { default as Package2Icon } from '@material-symbols/svg-300/outlined/package_2.svg';
export { default as PersonIcon } from '@material-symbols/svg-300/outlined/person.svg';
export { default as RecenterIcon } from '@material-symbols/svg-300/outlined/recenter.svg';
export { default as RemoveIcon } from '@material-symbols/svg-300/outlined/remove.svg';
export { default as RequestQuoteIcon } from '@material-symbols/svg-300/outlined/request_quote.svg';
export { default as SearchIcon } from '@material-symbols/svg-300/outlined/search.svg';
export { default as SendIcon } from '@material-symbols/svg-300/outlined/send.svg';
export { default as ShoppingBasketIcon } from '@material-symbols/svg-300/outlined/shopping_basket.svg';

// Brand marks
export { default as FacebookIcon } from './brand/facebook.svg';
export { default as InstagramIcon } from './brand/instagram.svg';
export { default as WhatsAppIcon } from './brand/whatsapp.svg';
