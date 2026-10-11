import React from 'react';
import styles from './SectionHeader.module.css';

export interface SectionHeaderProps {
  title: React.ReactNode;
  lead?: React.ReactNode;
  align?: 'left' | 'center';
  as?: 'h1' | 'h2' | 'h3';
  tone?: 'light' | 'dark';
  className?: string;
  titleId?: string;
}

export function SectionHeader({
  title,
  lead,
  align = 'left',
  as: Component = 'h2',
  tone = 'light',
  className = '',
  titleId,
}: SectionHeaderProps) {
  const alignClass = styles[align] || styles.left;
  const toneClass = tone === 'dark' ? styles.dark : '';
  const levelClass = styles[Component] || styles.h2;

  return (
    <div className={`${styles.header} ${alignClass} ${toneClass} ${className}`.trim()} data-muncul="">
      <Component id={titleId} className={`${styles.title} ${levelClass}`}>
        {title}
      </Component>
      {lead && <p className={styles.lead}>{lead}</p>}
    </div>
  );
}
