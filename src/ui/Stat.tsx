import React from 'react';
import styles from './Stat.module.css';

export interface StatProps {
  title: React.ReactNode;
  desc: React.ReactNode;
  tone?: 'light' | 'dark';
  className?: string;
  id?: string;
}

export function Stat({
  title,
  desc,
  tone = 'light',
  className = '',
  id,
}: StatProps) {
  const toneClass = tone === 'dark' ? styles.dark : '';

  return (
    <div id={id} className={`${styles.stat} ${toneClass} ${className}`.trim()}>
      <div className={styles.title}>{title}</div>
      <div className={styles.desc}>{desc}</div>
    </div>
  );
}
