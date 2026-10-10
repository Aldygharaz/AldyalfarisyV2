import React from 'react';
import { useLocale } from '../context/LocaleContext';
import { useSegment } from '../context/SegmentContext';
import { content } from '../locales/content';
import { bukaWhatsApp, susunPesanWa, WA_PHONE } from '../lib/whatsapp';
import { Button, type ButtonProps } from './Button';

export interface TombolWAProps {
  sumber: string;
  pesan?: string;
  demo?: string;
  usaha?: string;
  kebutuhan?: string;
  paket?: string;
  variant?: ButtonProps['variant'];
  size?: ButtonProps['size'];
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  full?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ariaLabel?: string;
  id?: string;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  asLink?: boolean;
}

export function TombolWA({
  sumber,
  pesan,
  demo,
  usaha,
  kebutuhan,
  paket,
  variant = 'wa',
  size = 'normal',
  icon,
  iconPosition = 'left',
  full = false,
  className = '',
  style,
  children,
  ariaLabel,
  id,
  onClick,
  asLink = false,
}: TombolWAProps) {
  const { locale } = useLocale();
  const { segment } = useSegment();

  // Ambil jenis usaha dari segmen jika dipilih, jika tidak jangan berasumsi (B8)
  const currentSegItem = segment
    ? content[locale].segments.items.find((i) => i.id === segment)
    : null;
  const finalUsaha = usaha || (currentSegItem ? currentSegItem.waName : undefined);

  const rawText = susunPesanWa({
    sumber,
    demo,
    usaha: finalUsaha,
    kebutuhan,
    paket,
    customText: pesan,
    locale,
  });

  const waHref = `https://api.whatsapp.com/send?phone=${WA_PHONE}&text=${encodeURIComponent(rawText)}`;

  const handleClick = (e: React.MouseEvent<HTMLElement>) => {
    onClick?.(e);
    if (e.defaultPrevented) return;

    const isDesktop =
      typeof window !== 'undefined' &&
      window.innerWidth >= 1024 &&
      window.matchMedia('(pointer: fine)').matches;

    // Di desktop (1024px+ fine pointer), buka dialog QR dengan preventDefault (B8)
    if (isDesktop) {
      e.preventDefault();
    }

    bukaWhatsApp({
      sumber,
      demo,
      usaha: finalUsaha,
      kebutuhan,
      paket,
      customText: pesan,
      locale,
    });
  };

  if (asLink) {
    return (
      <a
        id={id}
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
        style={style}
        aria-label={ariaLabel}
        onClick={handleClick}
      >
        {children}
      </a>
    );
  }

  return (
    <Button
      id={id}
      href={waHref}
      target="_blank"
      rel="noopener noreferrer"
      variant={variant}
      size={size}
      icon={icon}
      iconPosition={iconPosition}
      full={full}
      className={className}
      ariaLabel={ariaLabel}
      onClick={handleClick}
    >
      {children}
    </Button>
  );
}

export default TombolWA;
