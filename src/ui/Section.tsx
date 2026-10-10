import React from 'react';
import styles from './Section.module.css';

export interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  id?: string;
  tone?: 'kertas' | 'putih' | 'malam';
  children: React.ReactNode;
  className?: string;
  as?: 'section' | 'div' | 'header' | 'footer' | 'main';
}

export function Section({
  id,
  tone = 'kertas',
  children,
  className = '',
  as: Component = 'section',
  ...rest
}: SectionProps) {
  const toneClass = styles[tone] || styles.kertas;
  const isDark = tone === 'malam';

  return (
    <Component
      id={id}
      data-nav-theme={isDark ? 'dark' : 'light'}
      className={`${styles.section} ${toneClass} ${className}`.trim()}
      {...rest}
    >
      {children}
    </Component>
  );
}
