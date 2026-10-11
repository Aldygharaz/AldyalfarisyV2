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
    // Hitung setelah hidrasi di browser
    const update = () => {
      setStatus(statusJamKerja(new Date()));
    };
    update();

    // Hitung ulang setiap 5 menit
    const interval = setInterval(update, 5 * 60 * 1000);
    return () => clearInterval(interval);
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
