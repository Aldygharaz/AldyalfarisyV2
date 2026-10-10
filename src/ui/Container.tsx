import React from 'react';
import styles from './Container.module.css';

export interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: 'normal' | 'sempit';
  children: React.ReactNode;
  className?: string;
  as?: 'div' | 'article' | 'nav' | 'header' | 'footer';
}

export function Container({
  size = 'normal',
  children,
  className = '',
  as: Component = 'div',
  ...rest
}: ContainerProps) {
  const sizeClass = styles[size] || styles.normal;

  return (
    <Component className={`${styles.container} ${sizeClass} ${className}`.trim()} {...rest}>
      {children}
    </Component>
  );
}
