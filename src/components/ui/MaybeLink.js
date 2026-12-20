import Link from 'next/link';

/**
 * A link when there is an href, otherwise a <span> with the same look, for details that
 * are not known yet. Internal paths use next/link; http(s) links open in a new tab.
 *
 * @param {{ href?: string | null, className?: string, children: import('react').ReactNode }} props
 */
export function MaybeLink({ href, className, children, ...rest }) {
  if (!href) {
    return (
      <span className={className} {...rest}>
        {children}
      </span>
    );
  }
  if (href.startsWith('/')) {
    return (
      <Link href={href} className={className} {...rest}>
        {children}
      </Link>
    );
  }
  const external = /^https?:/.test(href);
  return (
    <a
      href={href}
      className={className}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...rest}
    >
      {children}
    </a>
  );
}
