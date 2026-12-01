import styles from './GelembungWA.module.css';

export interface GelembungWAProps {
  teks: string;
  className?: string;
  isEn?: boolean;
}

export function GelembungWA({ teks, className = '', isEn = false }: GelembungWAProps) {
  const lines = teks ? teks.split('\n').filter(Boolean) : [];

  return (
    <div className={`${styles.wrap} order-summary ${className}`}>
      <div className={styles.chatHeader}>
        <img
          src="/portrait-avatar.webp"
          alt="Aldy Alfarisy"
          className={styles.avatar}
          width="36"
          height="36"
          loading="lazy"
        />
        <div className={styles.headerInfo}>
          <span className={styles.senderName}>Aldy Alfarisy</span>
          <span className={styles.senderSub}>
            WhatsApp {isEn ? 'Preview' : 'Pratinjau'}
          </span>
        </div>
      </div>

      <div className={styles.bubble}>
        {lines.map((line, idx) => {
          const isMarker = line.startsWith('(web-');
          return (
            <span
              key={`${idx}-${line}`}
              className={`${styles.baris} ${isMarker ? styles.barisPenanda : ''}`}
              title={isMarker ? (isEn ? 'A small tag so I know which part of the site you came from' : 'Penanda kecil supaya saya tahu Anda datang dari bagian mana') : undefined}
            >
              {line}
            </span>
          );
        })}
      </div>
    </div>
  );
}

export default GelembungWA;
