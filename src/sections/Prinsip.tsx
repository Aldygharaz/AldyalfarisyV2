import { WifiOff, Calculator, ShieldAlert, ArrowRight } from 'lucide-react';
import { Section, Container, SectionHeader } from '../ui';
import { useLocale } from '../context/LocaleContext';
import { content } from '../locales/content';
import { getDemoById } from '../lib/demos';
import { Link } from '../lib/router';
import styles from './Prinsip.module.css';

const PRINSIP_ICONS = [WifiOff, Calculator, ShieldAlert];

export default function Prinsip() {
  const { locale } = useLocale();
  const t = content[locale].prinsip;

  return (
    <Section id="prinsip" tone="kertas" className={styles.sectionWrapper}>
      <Container>
        <SectionHeader title={t.title} />

        <div className={styles.grid}>
          {t.items.map((item, idx) => {
            const Icon = PRINSIP_ICONS[idx] || ShieldAlert;
            return (
              <article key={item.title} className={styles.card}>
                <div className={styles.iconWrap}>
                  <Icon size={24} />
                </div>

                <h3 className={styles.cardTitle}>{item.title}</h3>
                <p className={styles.cardDesc}>{item.desc}</p>

                <div className={styles.targetsBox}>
                  <span className={styles.seeInLabel}>{t.seeIn}</span>
                  <div className={styles.chipsList}>
                    {item.targets.map((tgt) => {
                      const demo = getDemoById(tgt);
                      if (!demo) return null;
                      const label = demo.name[locale];
                      const href = locale === 'en' ? `/en/contoh/${demo.slug}` : `/contoh/${demo.slug}`;
                      return (
                        <Link
                          key={tgt}
                          href={href}
                          className={styles.chipBtn}
                          title={`${t.seeIn} ${label}`}
                        >
                          <span>{label}</span>
                          <ArrowRight size={12} />
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
