import React from 'react';
import styles from './SegmentedControl.module.css';

export interface SegmentedOption {
  value: string;
  label: string;
}

export interface SegmentedControlProps {
  options: SegmentedOption[];
  value: string;
  onChange: (val: string) => void;
  label: string;
  tone?: 'light' | 'dark';
  className?: string;
  id?: string;
}

export function SegmentedControl({
  options,
  value,
  onChange,
  label,
  tone = 'light',
  className = '',
  id,
}: SegmentedControlProps) {
  const toneClass = tone === 'dark' ? styles.dark : '';

  const handleKeyDown = (e: React.KeyboardEvent, currentIndex: number) => {
    let nextIndex = currentIndex;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      nextIndex = (currentIndex + 1) % options.length;
      e.preventDefault();
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      nextIndex = (currentIndex - 1 + options.length) % options.length;
      e.preventDefault();
    }
    if (nextIndex !== currentIndex) {
      onChange(options[nextIndex].value);
    }
  };

  return (
    <div
      id={id}
      role="radiogroup"
      aria-label={label}
      className={`${styles.wrapper} ${toneClass} ${className}`.trim()}
    >
      {options.map((opt, idx) => {
        const isChecked = opt.value === value;
        return (
          <button
            key={opt.value}
            role="radio"
            type="button"
            aria-checked={isChecked}
            tabIndex={isChecked ? 0 : -1}
            onClick={() => onChange(opt.value)}
            onKeyDown={(e) => handleKeyDown(e, idx)}
            className={styles.option}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
