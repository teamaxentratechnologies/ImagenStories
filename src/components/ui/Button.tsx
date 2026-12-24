import React from 'react';
import { Link } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { BUTTON_STYLES } from '../../config/designSystem';

type ButtonVariant = keyof typeof BUTTON_STYLES.variants;
type ButtonSize = keyof typeof BUTTON_STYLES.sizes;

interface SharedProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  loadingLabel?: string;
  className?: string;
  children: React.ReactNode;
}

type ButtonProps = SharedProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof SharedProps> & {
    to?: undefined;
    href?: undefined;
  };

type LinkButtonProps = SharedProps & {
  to: string;
  href?: undefined;
  onClick?: () => void;
};

type ExternalLinkButtonProps = SharedProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof SharedProps> & {
    href: string;
    to?: undefined;
  };

export function Button({
  variant = 'obsidian',
  size = 'md',
  loading = false,
  loadingLabel,
  className = '',
  children,
  ...rest
}: ButtonProps | LinkButtonProps | ExternalLinkButtonProps) {
  const classes = `${BUTTON_STYLES.base} ${BUTTON_STYLES.variants[variant]} ${BUTTON_STYLES.sizes[size]} ${className}`;

  if ('to' in rest && typeof rest.to === 'string') {
    return (
      <Link to={rest.to} onClick={rest.onClick} className={classes}>
        {children}
      </Link>
    );
  }

  if ('href' in rest && typeof rest.href === 'string') {
    const { href, ...anchorProps } = rest as React.AnchorHTMLAttributes<HTMLAnchorElement> & {
      href: string;
    };
    return (
      <a href={href} className={classes} {...anchorProps}>
        {children}
      </a>
    );
  }

  const {
    type = 'button',
    disabled,
    ...buttonProps
  } = rest as React.ButtonHTMLAttributes<HTMLButtonElement>;
  const isDisabled = Boolean(disabled || loading);

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      className={classes}
      {...buttonProps}
    >
      {loading && <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" aria-hidden="true" />}
      {loading && loadingLabel ? loadingLabel : children}
    </button>
  );
}
