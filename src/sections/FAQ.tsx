import { useState, useMemo } from 'react';
import { ChevronDown, MessageCircle, Search } from 'lucide-react';
import { useLocale } from '../context/LocaleContext';
import { content } from '../locales/content';
import { track } from '../lib/analytics';
import { Section, Container, Dialog, TombolWA } from '../ui';
import styles from './FAQ.module.css';

interface FaqItem {
  readonly q: string;
  readonly a: string;
}

export default function FAQ() {
  const { locale } = useLocale();
  const isEn = locale === 'en';
  const faq = content[locale].faq;

  // Flatten all items
  const allQuestions = useMemo<FaqItem[]>(() => {
    return faq.groups.flatMap((g) => g.items.map((it) => ({ q: it.q, a: it.a })));
  }, [faq.groups]);

  // 5 Top Questions sesuai Master Plan B8:
  // 1: biaya, 2: kenapa harga tidak ditulis, 3: berapa lama jadinya, 4: kalau sistem bermasalah, 5: data milik siapa
  const topFiveQuestions = useMemo<FaqItem[]>(() => {
    const list: FaqItem[] = [];
    const q1 = allQuestions.find((item) => /biaya|cost/i.test(item.q));
    const q2 = allQuestions.find((item) => /tidak ditulis|nggak ditulis|not listed|transparent/i.test(item.q));
    const q3 = allQuestions.find((item) => /lama|how long/i.test(item.q));
    const q4 = allQuestions.find((item) => /bermasalah|issues|trouble/i.test(item.q));
    const q5 = allQuestions.find((item) => /data/i.test(item.q));

    if (q1) list.push(q1);
    if (q2) list.push(q2);
    if (q3) list.push(q3);
    if (q4) list.push(q4);
    if (q5) list.push(q5);

    // Fallback jika ada yang belum mencukupi 5 pertanyaan
    for (const item of allQuestions) {
      if (list.length >= 5) break;
      if (!list.includes(item)) {
        list.push(item);
      }
    }

    return list;
  }, [allQuestions]);

  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalSearch, setModalSearch] = useState('');
  const [modalOpenKey, setModalOpenKey] = useState<number | null>(null);

  const filteredModalQuestions = useMemo(() => {
    if (!modalSearch.trim()) return allQuestions;
    const q = modalSearch.toLowerCase();
    return allQuestions.filter(
      (item) => item.q.toLowerCase().includes(q) || item.a.toLowerCase().includes(q)
    );
  }, [allQuestions, modalSearch]);

  return (
    <Section tone="kertas" id="faq" data-snap="true" aria-labelledby="faq-title" className={styles.sectionWrapper}>
      <Container>
        <div className={styles.faqLayout}>
          {/* Kolom Kiri: Judul & CTA WA */}
          <div className={styles.leftCol}>
            <h2 id="faq-title" className={styles.title}>{faq.title}</h2>
            <p className={styles.lead}>{faq.ask}</p>
            <TombolWA
              sumber="faq"
              className={styles.btnWa}
              onClick={() => track('wa_click', { location: 'faq' })}
            >
              <MessageCircle size={15} />
              <span>{isEn ? 'Ask on WhatsApp' : 'Tanya di WhatsApp'}</span>
            </TombolWA>
          </div>

          {/* Kolom Kanan: 5 Pertanyaan Teratas + Tombol Modal */}
          <div className={styles.rightCol}>
            {topFiveQuestions.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={idx}
                  className={`${styles.faqItem} ${isOpen ? styles.faqItemOpen : ''}`}
                  data-muncul=""
                  style={{ '--urut': idx } as React.CSSProperties}
                >
                  <button
                    type="button"
                    className={`${styles.faqBtn} faq-q`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${idx}`}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                  >
                    <span>{item.q}</span>
                    <span className={`${styles.faqIcon} ${isOpen ? styles.faqIconOpen : ''}`}>
                      <ChevronDown size={16} />
                    </span>
                  </button>
                  <div
                    id={`faq-a-${idx}`}
                    className={styles.faqAnswerWrap}
                    data-buka={isOpen ? '1' : '0'}
                    role="region"
                    aria-hidden={!isOpen}
                    inert={!isOpen}
                  >
                    <div className={`${styles.faqAnswer} faq-a-inner`}>
                      <p style={{ margin: 0 }}>{item.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}

            <button
              type="button"
              className={styles.showAllBtn}
              onClick={() => {
                setIsModalOpen(true);
                track('menu_open', { target: 'faq' });
              }}
            >
              <span>{isEn ? `See all questions (${allQuestions.length})` : `Lihat semua pertanyaan (${allQuestions.length})`}</span>
              <ChevronDown size={14} />
            </button>
          </div>
        </div>

        {/* Modal Semua Pertanyaan */}
        <Dialog
          open={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title={isEn ? `All Questions (${allQuestions.length})` : `Semua Pertanyaan (${allQuestions.length})`}
        >
          <div style={{ position: 'relative' }}>
            <input
              type="text"
              placeholder={isEn ? 'Search question...' : 'Cari pertanyaan...'}
              value={modalSearch}
              onChange={(e) => setModalSearch(e.target.value)}
              className={styles.dialogSearch}
              aria-label={isEn ? 'Search questions' : 'Cari pertanyaan'}
            />
            <Search size={16} style={{ position: 'absolute', right: '12px', top: '12px', color: 'var(--abu)', pointerEvents: 'none' }} />
          </div>

          <div className={styles.dialogList}>
            {filteredModalQuestions.map((item, idx) => {
              const isOpen = modalOpenKey === idx;
              return (
                <div key={idx} className={`${styles.faqItem} ${isOpen ? styles.faqItemOpen : ''}`}>
                  <button
                    type="button"
                    className={styles.faqBtn}
                    onClick={() => setModalOpenKey(isOpen ? null : idx)}
                  >
                    <span>{item.q}</span>
                    <span className={`${styles.faqIcon} ${isOpen ? styles.faqIconOpen : ''}`}>
                      <ChevronDown size={15} />
                    </span>
                  </button>
                  {isOpen && (
                    <div className={styles.faqAnswer}>
                      <p style={{ margin: 0 }}>{item.a}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </Dialog>
      </Container>
    </Section>
  );
}
