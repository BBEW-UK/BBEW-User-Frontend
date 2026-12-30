/**
 * Brand marks (social networks) are not in Lucide. They are single-colour
 * 24px drawings made to match the designs, written as components like the Lucide
 * icons: 1em square, currentColor, decorative unless the caller labels them.
 */

function BrandSvg({ className, children, ...props }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width="1em"
      height="1em"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className={className}
      {...props}
    >
      {children}
    </svg>
  );
}

export function FacebookIcon(props) {
  return (
    <BrandSvg {...props}>
      <path d="M15.6 22h2.9a3.5 3.5 0 0 0 3.5-3.5v-13A3.5 3.5 0 0 0 18.5 2h-13A3.5 3.5 0 0 0 2 5.5v13A3.5 3.5 0 0 0 5.5 22h7.1v-8.4h-2.4V11h2.4V9.2c0-2.4 1.6-3.8 4-3.8h2v2.8h-1.5c-.9 0-1.5.4-1.5 1.2V11h2.8l-.4 2.6h-2.4z" />
    </BrandSvg>
  );
}

export function InstagramIcon(props) {
  return (
    <BrandSvg {...props}>
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="12" r="4.4" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="17.45" cy="6.55" r="1.25" />
    </BrandSvg>
  );
}

export function WhatsAppIcon(props) {
  return (
    <BrandSvg {...props}>
      <path
        d="M3.2 20.6l1.22-4.72A8.75 8.75 0 1 1 9.01 19.72z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        transform="translate(7.7 7.2) scale(.01265) translate(-140 820)"
        d="M775.38-140Q669-140 556-193.69q-113-53.7-211-151.7-97.61-98-151.31-210.8Q140-669 140-775.38 140-794 152.81-807t31.42-13h114.23q15.54 0 26.31 10.19 10.77 10.2 15.15 26.35l23.93 107.54q2 14.77-1.08 26.84Q359.69-637 351.31-629l-94.62 92.15q26.77 45.93 56.54 85.08t64.39 73.54q37.38 38.38 79.53 70.08 42.16 31.69 90.24 57.61l90.76-93.38q10-11 22.23-14.81 12.24-3.81 26-1.81l97.08 21.39q16.15 3.61 26.35 16.19Q820-310.38 820-294.23v110q0 18.61-13 31.42Q794-140 775.38-140Z"
      />
    </BrandSvg>
  );
}
