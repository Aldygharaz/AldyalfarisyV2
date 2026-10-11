import React from 'react';
import styles from './Button.module.css';

export interface ButtonProps {
  variant?: 'utama' | 'kedua' | 'garis' | 'garisDark' | 'wa' | 'teks';
  size?: 'normal' | 'kecil' | 'besar';
  href?: string;
  target?: string;
  rel?: string;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  full?: boolean;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  ariaLabel?: string;
  id?: string;
}

export function Button({
  variant = 'utama',
  size = 'normal',
  style,
  href,
  target,
  rel,
  icon,
  iconPosition = 'left',
  full = false,
  type = 'button',
  disabled = false,
  onClick,
  children,
  className = '',
  ariaLabel,
  id,
  ...rest
}: ButtonProps) {
  const variantClass = styles[variant] || styles.utama;
  const sizeClass = styles[size] || styles.normal;
  const fullClass = full ? styles.full : '';
  const combinedClassName = `${styles.button} ${variantClass} ${sizeClass} ${fullClass} ${className}`.trim();

  const content = (
    <>
      {icon && iconPosition === 'left' && <span className="inline-flex shrink-0 items-center justify-center">{icon}</span>}
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', whiteSpace: 'nowrap' }}>{children}</span>
      {icon && iconPosition === 'right' && <span className="inline-flex shrink-0 items-center justify-center">{icon}</span>}
    </>
  );

  if (href) {
    return (
      <a
        id={id}
        href={href}
        target={target}
        rel={target === '_blank' ? (rel || 'noopener noreferrer') : rel}
        className={combinedClassName}
        style={style}
        onClick={onClick as React.MouseEventHandler<HTMLAnchorElement>}
        aria-label={ariaLabel}
        {...rest}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      id={id}
      type={type}
      disabled={disabled}
      className={combinedClassName}
      style={style}
      onClick={onClick as React.MouseEventHandler<HTMLButtonElement>}
      aria-label={ariaLabel}
      {...rest}
    >
      {content}
    </button>
  );
}
