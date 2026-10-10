import React from 'react';
import styles from './BrowserFrame.module.css';

export interface BrowserFrameProps {
  domain: string;
  live?: boolean;
  liveText?: string;
  tone?: 'light' | 'dark';
  children: React.ReactNode;
  className?: string;
}

export function BrowserFrame({
  domain,
  live = false,
  liveText = 'Online',
  tone = 'dark',
  children,
  className = '',
}: BrowserFrameProps) {
  const toneClass = tone === 'light' ? styles.light : '';

  return (
    <div className={`${styles.frame} ${toneClass} ${className}`.trim()}>
      <div className={styles.bar}>
        <div className={styles.dots} aria-hidden="true">
          <span className={styles.dot} />
          <span className={styles.dot} />
          <span className={styles.dot} />
        </div>
        <div className={styles.addressBar}>
          <span className={styles.domain}>{domain}</span>
        </div>
        <div className={styles.status}>
          {live && (
            <>
              <span className={styles.statusDot} aria-hidden="true" />
              <span className={styles.statusText}>{liveText}</span>
            </>
          )}
        </div>
      </div>
      <div className={styles.content}>{children}</div>
    </div>
  );
}
