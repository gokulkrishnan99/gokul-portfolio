import type { ReactNode } from 'react';
import { Link } from 'react-router';

type Variant = 'primary' | 'secondary' | 'ghost';

interface BaseProps {
  variant?: Variant;
  className?: string;
  children: ReactNode;
}

interface ButtonAsLink extends BaseProps {
  to: string;
  href?: never;
  external?: never;
  download?: never;
  onClick?: never;
  type?: never;
  ariaLabel?: string;
}

interface ButtonAsAnchor extends BaseProps {
  href: string;
  to?: never;
  external?: boolean;
  download?: string | boolean;
  onClick?: never;
  type?: never;
  ariaLabel?: string;
}

interface ButtonAsNative extends BaseProps {
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  to?: never;
  href?: never;
  external?: never;
  download?: never;
  ariaLabel?: string;
}

export type ButtonProps = ButtonAsLink | ButtonAsAnchor | ButtonAsNative;

const VARIANT_CLASSES: Record<Variant, string> = {
  primary:
    'bg-[var(--accent)] text-[var(--accent-contrast)] hover:bg-[var(--accent-hover)] border border-transparent font-semibold shadow-sm',
  secondary:
    'bg-[var(--bg-elevated)] text-[var(--text-primary)] border border-[var(--border-strong)] hover:bg-[var(--bg-hover)] font-medium',
  ghost:
    'bg-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-secondary)] border border-transparent font-medium',
};

const BASE_CLASSES =
  'inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm transition-colors duration-150 cursor-pointer no-underline';

export function ActionButton(props: ButtonProps) {
  const variant = props.variant ?? 'primary';
  const classes = `${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${props.className ?? ''}`.trim();

  if ('to' in props && props.to !== undefined) {
    return (
      <Link to={props.to} className={classes} aria-label={props.ariaLabel}>
        {props.children}
      </Link>
    );
  }

  if ('href' in props && props.href !== undefined) {
    const isExternal = props.external ?? props.href.startsWith('http');
    return (
      <a
        href={props.href}
        className={classes}
        aria-label={props.ariaLabel}
        download={props.download}
        target={isExternal ? '_blank' : undefined}
        rel={isExternal ? 'noopener noreferrer' : undefined}
      >
        {props.children}
      </a>
    );
  }

  return (
    <button
      type={props.type ?? 'button'}
      onClick={props.onClick}
      className={classes}
      aria-label={props.ariaLabel}
    >
      {props.children}
    </button>
  );
}
