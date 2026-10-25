import React from 'react';
import styles from './Chip.module.css';

export interface ChipProps {
  pressed?: boolean;
  selected?: boolean;
  onClick?: () => void;
  children: React.ReactNode;
  className?: string;
  tone?: 'light' | 'dark';
  id?: string;
  disabled?: boolean;
  role?: string;
  'aria-selected'?: boolean;
  'aria-controls'?: string;
}

export function Chip({
  pressed = false,
  selected,
  onClick,
  children,
  className = '',
  tone = 'light',
  id,
  disabled = false,
  role,
  'aria-selected': ariaSelected,
  'aria-controls': ariaControls,
}: ChipProps) {
  const isPressed = selected !== undefined ? selected : pressed;
  const toneClass = tone === 'dark' ? styles.dark : '';

  return (
    <button
      id={id}
      type="button"
      role={role}
      aria-pressed={role === 'tab' ? undefined : isPressed}
      aria-selected={role === 'tab' ? (ariaSelected !== undefined ? ariaSelected : isPressed) : ariaSelected}
      aria-controls={ariaControls}
      disabled={disabled}
      onClick={onClick}
      className={`${styles.chip} ${isPressed ? styles.pressed : ''} ${toneClass} ${className}`.trim()}
    >
      {children}
    </button>
  );
}
