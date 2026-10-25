import { useState, useEffect } from 'react';
import { useLocale } from '../context/LocaleContext';
import { content } from '../locales/content';
import { statusJamKerja, type StatusKerja } from '../lib/kontak';
import styles from './StatusJamKerja.module.css';

export interface StatusJamKerjaProps {
  className?: string;
}

export function StatusJamKerja({ className = '' }: StatusJamKerjaProps) {
  const { locale } = useLocale();
  const t = content[locale].jamKerja;

  // Prerender default: status null (menampilkan teks jadwal untuk hindari hydration mismatch)
  const [status, setStatus] = useState<StatusKerja | null>(null);

  useEffect(() => {
    // Putaran 18: perhitungan pertama dipindahkan ke requestIdleCallback
    const update = () => {
      setStatus(statusJamKerja(new Date()));
    };

    let intervalId: ReturnType<typeof setInterval> | null = null;
    let idleId: number | null = null;
    let timeoutId: ReturnType<typeof setTimeout> | null = null;

    const mulai = () => {
      update();
      // Hitung ulang setiap 5 menit
      intervalId = setInterval(update, 5 * 60 * 1000);
    };

    if (typeof window !== 'undefined' && 'requestIdleCallback' in window) {
      idleId = (window as Window & {
        requestIdleCallback: (fn: () => void) => number;
      }).requestIdleCallback(mulai);
    } else {
      timeoutId = setTimeout(mulai, 1000);
    }

    return () => {
      if (idleId !== null && typeof window !== 'undefined' && 'cancelIdleCallback' in window) {
        (window as Window & { cancelIdleCallback: (id: number) => void }).cancelIdleCallback(idleId);
      }
      if (timeoutId !== null) clearTimeout(timeoutId);
      if (intervalId !== null) clearInterval(intervalId);
    };
  }, []);

  const isBuka = status === 'buka';

  const getText = () => {
    if (!status) return t.jadwal;
    switch (status) {
      case 'buka':
        return t.buka;
      case 'nanti-pagi':
        return t.nantiPagi;
      case 'besok':
        return t.besok;
      case 'senin':
        return t.senin;
      default:
        return t.jadwal;
    }
  };

  return (
    <div className={`${styles.statusWrap} ${className}`}>
      <span className={`${styles.dot} ${isBuka ? styles.dotBuka : ''}`} aria-hidden="true" />
      <span className={styles.text}>{getText()}</span>
    </div>
  );
}

export default StatusJamKerja;
