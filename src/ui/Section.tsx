import React, { forwardRef } from 'react';
import styles from './Section.module.css';

export interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  id?: string;
  tone?: 'kertas' | 'putih' | 'malam';
  children: React.ReactNode;
  className?: string;
  as?: 'section' | 'div' | 'header' | 'footer' | 'main';
}

export const Section = forwardRef<HTMLElement, SectionProps>(function Section(
  {
    id,
    tone = 'kertas',
    children,
    className = '',
    as: Component = 'section',
    ...rest
  },
  ref
) {
  const toneClass = styles[tone] || styles.kertas;
  const isDark = tone === 'malam';

  return React.createElement(
    Component,
    {
      ref,
      id,
      'data-nav-theme': isDark ? 'dark' : 'light',
      className: `${styles.section} ${toneClass} ${className}`.trim(),
      ...rest,
    },
    children
  );
});
