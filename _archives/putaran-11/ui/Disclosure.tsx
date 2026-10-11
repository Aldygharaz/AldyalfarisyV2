import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import styles from './Disclosure.module.css';

export interface DisclosureProps {
  summary: React.ReactNode;
  children: React.ReactNode;
  defaultOpen?: boolean;
  tone?: 'light' | 'dark';
  className?: string;
  id?: string;
}

export function Disclosure({
  summary,
  children,
  defaultOpen = false,
  tone = 'light',
  className = '',
  id,
}: DisclosureProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const toneClass = tone === 'dark' ? styles.dark : '';

  return (
    <details
      id={id}
      open={isOpen}
      onToggle={(e) => setIsOpen((e.currentTarget as HTMLDetailsElement).open)}
      className={`${styles.details} ${toneClass} ${className}`.trim()}
    >
      <summary className={styles.summary}>
        <span>{summary}</span>
        <span className={styles.icon}>
          <ChevronDown size={18} aria-hidden="true" />
        </span>
      </summary>
      <div className={styles.content}>
        {children}
      </div>
    </details>
  );
}
