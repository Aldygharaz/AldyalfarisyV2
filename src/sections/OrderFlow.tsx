import { useState, useMemo, useSyncExternalStore } from 'react';
import {
  Check,
  ArrowLeft,
  ArrowRight,
  RotateCcw,
  Mail,
  MessageCircle,
  ShieldCheck,
  ChevronDown,
} from 'lucide-react';
import { useLocale } from '../context/LocaleContext';
import { useSegment, type SegmentId } from '../context/SegmentContext';
import { useOrder } from '../context/OrderContext';
import { content } from '../locales/content';
import { buildOrderWaText, buildOrderWaUrl } from '../lib/whatsapp';
import { track } from '../lib/analytics';
import { Section, Container, TombolWA } from '../ui';
import GelembungWA from '../ui/GelembungWA';
import { ambilSumber } from '../lib/sumber';

// sessionStorage tidak berubah selama halaman terbuka, jadi tidak ada yang perlu didengarkan
const berlanggananKosong = () => () => {};
import StatusJamKerja from '../ui/StatusJamKerja';
import styles from './OrderFlow.module.css';

export default function OrderFlow() {
  const { locale } = useLocale();
  const isEn = locale === 'en';
  const { segment, setSegment } = useSegment();
  const { needs, toggleNeed, pkg, timing, setTiming, otherBusiness, setOtherBusiness, step, setStep } = useOrder();

  const t = content[locale].orderFlow;
  const seg = content[locale].segments;
  const [customProblem, setCustomProblem] = useState('');
  const [mobileBubbleOpen, setMobileBubbleOpen] = useState(false);
  // sumber pengunjung dibaca setelah halaman hidup, supaya render pertama sama dengan HTML prerender
  const sumber = useSyncExternalStore(berlanggananKosong, ambilSumber, () => '');

  const chooseBusiness = (id: SegmentId | 'lain') => {
    if (id === 'lain') {
      setSegment(null);
      setOtherBusiness(true);
    } else {
      setSegment(id);
      setOtherBusiness(false);
    }
    setStep(needs.length > 0 && timing ? 4 : 2);
  };

  const waText = useMemo(() => {
    return buildOrderWaText({
      locale,
      segment,
      needs,
      pkg,
      problem: customProblem.trim(),
      timing,
      sumber,
    });
  }, [locale, segment, needs, pkg, timing, customProblem, sumber]);

  const waUrl = useMemo(() => {
    return buildOrderWaUrl({
      locale,
      segment,
      needs,
      pkg,
      problem: customProblem.trim(),
      timing,
      sumber,
    });
  }, [locale, segment, needs, pkg, timing, customProblem, sumber]);

  return (
    <Section tone="malam" className={styles.orderSection} id="pesan" data-snap="true" aria-labelledby="order-title">
      <Container>
        <div className={styles.orderLayout}>
          {/* Kolom Kiri: Judul, Kalkulator Baru D1, Kontak Langsung */}
          <div className={styles.leftCol}>
            <div>
              <h2 id="order-title" className={styles.title}>
                {isEn ? 'What wears you out most in your business?' : 'Apa yang paling bikin capek di usaha Anda?'}
              </h2>
              <p className={styles.lead}>
                {isEn
                  ? 'Keep it brief. I will reply with a few questions and a sketch of the solution.'
                  : 'Ceritakan singkat saja. Saya balas dengan beberapa pertanyaan dan gambaran solusinya.'}
              </p>
            </div>

            {/* Kontak Langsung Aldy */}
            <div className={styles.aldyContactRow}>
              <img
                src="/portrait-avatar.webp"
                alt="Aldy Alfarisy"
                className={styles.aldyAvatar}
                width="40"
                height="40"
                loading="lazy"
              />
              <div className={styles.aldyContactTextWrap}>
                <p className={styles.aldyText}>
                  {isEn ? 'I reply myself, Aldy.' : 'Yang membalas saya sendiri, Aldy.'}
                </p>
                <StatusJamKerja />
              </div>
            </div>

            <div className={styles.directLinksRow}>
              <TombolWA sumber="pesan-langsung" className={styles.btnDirectWa}>
                <MessageCircle size={14} />
                <span>{isEn ? 'WhatsApp directly' : 'WhatsApp langsung'}</span>
              </TombolWA>

              <a href="mailto:aldyalfarisy24@gmail.com" className={styles.linkDirectEmail}>
                <Mail size={13} style={{ display: 'inline', marginRight: '4px' }} />
                <span>aldyalfarisy24@gmail.com</span>
              </a>
            </div>

            {/* 3 Butir Kepercayaan */}
            <div className={styles.trustPillsRow}>
              <span className={styles.trustPill}>
                <ShieldCheck size={13} style={{ color: '#38BDF8' }} />
                {isEn ? 'Free to chat' : 'Gratis ngobrol'}
              </span>
              <span className={styles.trustPill}>
                <ShieldCheck size={13} style={{ color: '#38BDF8' }} />
                {isEn ? 'No hidden costs' : 'Tanpa biaya tersembunyi'}
              </span>
              <span className={styles.trustPill}>
                <ShieldCheck size={13} style={{ color: '#38BDF8' }} />
                {isEn ? 'You can stop midway' : 'Boleh berhenti di tengah jalan'}
              </span>
            </div>
            <p className={styles.reassuranceNote}>
              {isEn
                ? 'Chatting first is free. If I cannot help, I will tell you frankly.'
                : 'Ngobrol dulu gratis. Kalau saya nggak bisa bantu, saya bilang terus terang.'}
            </p>
          </div>

          {/* Kolom Kanan: Formulir 3 Langkah */}
          <div className={styles.rightCol}>
            <div className={styles.formCard} data-muncul="">
              <div>
                <div className={styles.stepHeader}>
                  <span className={`${styles.stepIndicator} order-progress-label`}>
                    {step === 4
                      ? (isEn ? 'Ready to send' : 'Ringkasan siap')
                      : step === 3
                      ? (isEn ? 'Step 3 of 3 (Step 2 of 3 done)' : 'Langkah 3 dari 3 (Langkah 2 dari 3 selesai)')
                      : step === 2
                      ? (isEn ? 'Step 2 of 3 (Step 1 of 3 done)' : 'Langkah 2 dari 3 (Langkah 1 dari 3 selesai)')
                      : (isEn ? 'Step 1 of 3' : 'Langkah 1 dari 3')}
                  </span>
                  <button
                    type="button"
                    className="order-restart"
                    disabled={step === 1 && !segment}
                    onClick={() => {
                      setStep(1);
                      setSegment(null);
                      setOtherBusiness(false);
                    }}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: (step === 1 && !segment) ? 'transparent' : 'var(--abu)',
                      pointerEvents: (step === 1 && !segment) ? 'none' : 'auto',
                      fontSize: '13px',
                      cursor: (step === 1 && !segment) ? 'default' : 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '4px',
                      minHeight: '44px',
                      minWidth: '44px',
                      padding: '12px 8px',
                    }}
                  >
                    <RotateCcw size={12} />
                    <span>{isEn ? 'Reset' : 'Ulang'}</span>
                  </button>
                </div>

                {/* LANGKAH 1: Jenis Usaha */}
                {step === 1 && (
                  <div>
                    <h3 className={styles.stepTitle}>{t.q1}</h3>
                    <div className={styles.segmentsGrid}>
                      {seg.items.map((item) => (
                        <button
                          type="button"
                          key={item.id}
                          className={`${styles.segmentBtn} order-opt ${segment === item.id ? styles.segmentBtnActive : ''}`}
                          onClick={() => chooseBusiness(item.id as SegmentId)}
                        >
                          <span>{item.label}</span>
                        </button>
                      ))}
                      <button
                        type="button"
                        className={`${styles.segmentBtn} ${styles.segmentBtnFull} order-opt ${otherBusiness ? styles.segmentBtnActive : ''}`}
                        onClick={() => chooseBusiness('lain')}
                      >
                        <span>{isEn ? 'Other business' : 'Usaha lain'}</span>
                      </button>
                    </div>
                  </div>
                )}

                {/* LANGKAH 2: Kebutuhan */}
                {step === 2 && (
                  <div>
                    <h3 className={styles.stepTitle}>{t.q2}</h3>
                    <div className={styles.needsGrid}>
                      {t.needs.map((n) => {
                        const isChosen = needs.includes(n.id);
                        return (
                          <button
                            type="button"
                            key={n.id}
                            className={`${styles.needBtn} order-opt ${isChosen ? styles.needBtnActive : ''}`}
                            onClick={() => toggleNeed(n.id)}
                            aria-pressed={isChosen}
                          >
                            <span style={{ flex: 1 }}>{n.label}</span>
                            {isChosen && <Check size={14} />}
                          </button>
                        );
                      })}
                    </div>
                    <div className={styles.stepNavRow}>
                      <button type="button" className={`${styles.btnNavBack} order-row-edit`} onClick={() => setStep(1)}>
                        <ArrowLeft size={13} /> {isEn ? 'Back' : 'Kembali'}
                      </button>
                      <button
                        type="button"
                        className={`${styles.btnNavNext} order-next`}
                        onClick={() => setStep(3)}
                        disabled={needs.length === 0}
                        style={{ opacity: needs.length === 0 ? 0.5 : 1 }}
                      >
                        {isEn ? 'Next' : 'Lanjut'} <ArrowRight size={13} />
                      </button>
                    </div>
                  </div>
                )}

                {/* LANGKAH 3: Waktu Mulai */}
                {step === 3 && (
                  <div>
                    <h3 className={styles.stepTitle}>{t.q3}</h3>
                    <div className={styles.timingGrid}>
                      {t.timingOptions.map((opt) => (
                        <button
                          type="button"
                          key={opt.id}
                          className={`${styles.timingBtn} order-pkg ${timing === opt.label ? styles.timingBtnActive : ''}`}
                          onClick={() => {
                            setTiming(opt.label);
                            setStep(4);
                          }}
                        >
                          <span>{opt.label}</span>
                          <ArrowRight size={14} />
                        </button>
                      ))}
                    </div>
                    <div className={styles.stepNavRow}>
                      <button type="button" className={`${styles.btnNavBack} order-row-edit`} onClick={() => setStep(2)}>
                        <ArrowLeft size={13} /> {isEn ? 'Back' : 'Kembali'}
                      </button>
                    </div>
                  </div>
                )}

                {/* LANGKAH 4: Pesan siap dikirim */}
                {step === 4 && (
                  <div>
                    <h3 className={styles.stepTitle}>
                      {isEn ? 'Your message is ready to send' : 'Pesan Anda siap dikirim'}
                    </h3>

                    <div className={styles.noteFieldWrap}>
                      <label htmlFor="order-note" className={styles.noteLabel}>
                        {t.problemLabel}
                      </label>
                      <textarea
                        id="order-note"
                        className={`${styles.noteTextarea} order-textarea`}
                        rows={2}
                        placeholder={t.problemPlaceholder}
                        value={customProblem}
                        onChange={(e) => setCustomProblem(e.target.value)}
                      />
                    </div>

                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${styles.btnSubmitSummary} order-send`}
                      onClick={() => track('order_submit', { step: 4 })}
                    >
                      <MessageCircle size={16} />
                      <span>{isEn ? 'Send to WhatsApp' : 'Kirim ke WhatsApp'}</span>
                    </a>

                    <div className={styles.stepNavRow}>
                      <button type="button" className={`${styles.btnNavBack} order-row-edit`} onClick={() => setStep(3)}>
                        <ArrowLeft size={13} /> {isEn ? 'Edit timing' : 'Ubah waktu'}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Gelembung WA Desktop: Tampil sejak langkah 1 */}
            <div className={styles.bubbleDesktopWrap}>
              <GelembungWA teks={waText} isEn={isEn} />
            </div>

            {/* Gelembung WA Mobile: Toggle button, terbuka otomatis saat langkah 4 */}
            <div className={styles.bubbleMobileWrap}>
              <button
                type="button"
                className={styles.btnToggleBubble}
                aria-expanded={step === 4 || mobileBubbleOpen}
                onClick={() => setMobileBubbleOpen(!mobileBubbleOpen)}
              >
                <span>{isEn ? 'Preview WhatsApp message' : 'Lihat pesan yang akan terkirim'}</span>
                <ChevronDown
                  size={16}
                  style={{
                    transform: (step === 4 || mobileBubbleOpen) ? 'rotate(180deg)' : 'none',
                    transition: 'transform 200ms var(--ease-out)',
                  }}
                />
              </button>
              {(step === 4 || mobileBubbleOpen) && (
                <div className={styles.bubbleMobileInner}>
                  <GelembungWA teks={waText} isEn={isEn} />
                </div>
              )}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
