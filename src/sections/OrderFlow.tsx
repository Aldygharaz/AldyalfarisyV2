import { useMemo, useRef, useState, useEffect } from 'react';
import { Check, ArrowLeft, ArrowRight, RotateCcw, Mail } from 'lucide-react';
import { useLocale } from '../context/LocaleContext';
import { useSegment, type SegmentId } from '../context/SegmentContext';
import { useOrder, type OrderStep } from '../context/OrderContext';
import { content } from '../locales/content';
import { buildOrderWaUrl } from '../lib/whatsapp';
import { track } from '../lib/analytics';
import { Section } from '../ui/Section';
import { Container } from '../ui/Container';
import { TombolWA } from '../ui/TombolWA';

// Kebutuhan yang paling sering dicari tiap jenis usaha, ditampilkan paling depan.
const SUGGESTED_NEEDS: Record<SegmentId, string[]> = {
  toko: ['kasir', 'pembukuan', 'website'],
  fnb: ['kasir', 'karyawan', 'website'],
  klinik: ['booking', 'karyawan', 'website'],
  distributor: ['pembukuan', 'pelanggan', 'website'],
  sekolah: ['sekolah', 'website', 'landing'],
  online: ['toko-online', 'website', 'landing'],
};

export default function OrderFlow() {
  const { locale } = useLocale();
  const { segment, setSegment } = useSegment();
  const { needs, toggleNeed, pkg, timing, setTiming, otherBusiness, setOtherBusiness, step, setStep, reset } = useOrder();
  const [problem, setProblem] = useState('');
  const panelRef = useRef<HTMLDivElement>(null);

  const t = content[locale].orderFlow;
  const seg = content[locale].segments;
  const packs = content[locale].packages;
  const contact = content[locale].contact;

  // Jika usaha sudah dipilih di Etalase dan masih di langkah 1, langsung mulai di langkah 2
  useEffect(() => {
    if ((segment !== null || otherBusiness) && step === 1) {
      setStep(2);
    }
  }, [segment, otherBusiness, step, setStep]);

  const orderedNeeds = useMemo(() => {
    const suggested = segment ? SUGGESTED_NEEDS[segment] : [];
    return [...t.needs].sort((a, b) => {
      if (a.id === 'konsultasi') return 1;
      if (b.id === 'konsultasi') return -1;
      const ia = suggested.indexOf(a.id);
      const ib = suggested.indexOf(b.id);
      return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
    });
  }, [t.needs, segment]);

  const goTo = (next: OrderStep) => {
    setStep(next);
    track('order_step', { step: next });
    // Jaga panel tetap terlihat di HP saat isi langkah berganti.
    requestAnimationFrame(() => {
      const el = panelRef.current;
      if (!el) return;
      const top = el.getBoundingClientRect().top;
      if (top < 0) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const chooseBusiness = (id: SegmentId | 'lain') => {
    if (id === 'lain') {
      setSegment(null);
      setOtherBusiness(true);
    } else {
      setSegment(id);
      setOtherBusiness(false);
    }
    // Kalau kebutuhan dan waktu mulai sudah terisi (misalnya dari tombol "Ubah"), kembali ke ringkasan.
    goTo(needs.length > 0 && timing ? 4 : 2);
  };

  const chooseTiming = (tLabel: string) => {
    setTiming(tLabel);
    goTo(4);
  };

  const restart = () => {
    reset();
    setSegment(null);
    setProblem('');
    setStep(1);
  };

  const completed = step === 4 ? 3 : step - 1;
  const progressLabel =
    step === 4 ? t.doneLabel : completed > 0 ? t.stepDone.replace('{n}', String(completed)) : t.stepOf.replace('{n}', '1');

  const businessLabel = segment
    ? seg.items.find((i) => i.id === segment)?.label || ''
    : otherBusiness
      ? t.otherBusiness
      : '';
  const needLabels = needs.map((id) => t.needs.find((n) => n.id === id)?.label).filter(Boolean).join(', ');
  const pkgItem = pkg ? packs.items.find((p) => p.id === pkg) : null;

  const waUrl = buildOrderWaUrl({ locale, segment, needs, pkg, problem, timing });

  return (
    <Section
      tone="malam"
      className="order-section"
      id="pesan"
      aria-labelledby="order-title"
    >
      {/* Anchor contact untuk link lama */}
      <div id="contact" style={{ position: 'absolute', top: 0 }} />

      <style>{`
        .order-section {
          position: relative;
          width: 100%;
          background: var(--malam);
          color: #ffffff;
        }

        .order-layout {
          display: grid;
          gap: 48px;
        }

        @media (min-width: 960px) {
          .order-layout {
            grid-template-columns: 420px 1fr;
            gap: 64px;
            align-items: flex-start;
          }
        }

        .order-intro-col {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .order-intro-col h2 {
          font-family: var(--font-display);
          font-size: clamp(26px, 6.4vw, 36px);
          font-weight: 600;
          line-height: 1.15;
          color: #ffffff;
          margin: 0;
        }

        .order-intro-desc {
          font-size: 16px;
          line-height: 1.6;
          color: #AFC0DF;
          margin: 0;
        }

        .order-email-box {
          margin-top: 16px;
          padding: 16px 20px;
          border-radius: 14px;
          border: 1px solid var(--malam-garis);
          background: var(--malam-2);
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .order-email-box svg {
          color: #AFC0DF;
          flex-shrink: 0;
        }

        .order-email-label {
          font-size: 13px;
          color: #AFC0DF;
          margin: 0;
        }

        .order-email-link {
          font-size: 15px;
          font-weight: 500;
          color: #ffffff;
          text-decoration: underline;
          text-underline-offset: 4px;
          min-height: 44px;
          display: inline-flex;
          align-items: center;
        }

        .order-email-link:hover {
          color: #60A5FA;
        }

        /* Kartu Pesan Latar Putih */
        .order-card {
          border-radius: 24px;
          border: 1px solid rgba(255, 255, 255, 0.12);
          background: #ffffff;
          color: var(--tinta);
          padding: 28px 24px;
          box-shadow: 0 24px 60px -12px rgba(0, 0, 0, 0.5);
          scroll-margin-top: 96px;
        }

        @media (min-width: 768px) {
          .order-card {
            padding: 36px 40px;
          }
        }

        .order-progress-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          margin-bottom: 10px;
        }

        .order-progress-label {
          font-size: 13px;
          font-weight: 600;
          color: var(--biru);
        }

        .order-bar {
          height: 6px;
          border-radius: 100px;
          background: #F1F5F9;
          overflow: hidden;
        }

        .order-bar-fill {
          height: 100%;
          border-radius: 100px;
          background: var(--biru);
          transition: width 0.45s cubic-bezier(0.2, 0.8, 0.2, 1);
        }

        .order-steps {
          display: flex;
          gap: 8px;
          margin: 14px 0 28px;
          flex-wrap: wrap;
        }

        .order-step-chip {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 13px;
          padding: 5px 10px;
          border-radius: 100px;
          background: #F1F5F9;
          color: var(--abu);
        }

        .order-step-chip.is-done {
          background: var(--biru-muda);
          color: var(--biru);
          font-weight: 600;
        }

        .order-step-chip.is-current {
          outline: 1.5px solid var(--biru);
          color: var(--tinta);
          font-weight: 600;
        }

        .order-picked-badge {
          display: inline-flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          padding: 10px 14px;
          margin-bottom: 18px;
          border-radius: 10px;
          background: var(--biru-muda);
          color: var(--biru);
          font-size: 14px;
          font-weight: 500;
        }

        .order-picked-change-btn {
          background: none;
          border: none;
          color: var(--biru);
          font-size: 13px;
          font-weight: 600;
          text-decoration: underline;
          cursor: pointer;
          min-height: 44px;
          display: inline-flex;
          align-items: center;
          padding: 8px 10px;
        }

        .order-q {
          font-family: var(--font-display);
          font-size: 22px;
          font-weight: 600;
          margin: 0 0 6px;
          color: var(--tinta);
        }

        .order-hint {
          font-size: 14px;
          color: var(--abu);
          margin: 0 0 18px;
        }

        .order-options {
          display: grid;
          gap: 12px;
          grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
          margin-top: 18px;
        }

        .order-opt {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          min-height: 48px;
          padding: 12px 14px;
          border-radius: 12px;
          border: 1px solid var(--garis);
          background: #ffffff;
          color: var(--tinta);
          font-size: 15px;
          font-weight: 500;
          text-align: left;
          cursor: pointer;
          line-height: 1.5;
          white-space: nowrap;
          transition: border-color 0.2s ease, background 0.2s ease;
        }

        .order-opt:hover {
          border-color: var(--biru);
        }

        .order-opt:focus-visible {
          outline: 2px solid var(--biru);
          outline-offset: 2px;
        }

        .order-opt[aria-pressed='true'] {
          border-color: var(--biru);
          background: var(--biru-muda);
          font-weight: 600;
        }

        .order-opt-check {
          flex-shrink: 0;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          display: grid;
          place-items: center;
          border: 1.5px solid var(--garis);
        }

        .order-opt[aria-pressed='true'] .order-opt-check {
          background: var(--biru);
          border-color: var(--biru);
          color: #fff;
        }

        .order-pkgs {
          display: grid;
          gap: 12px;
          margin-top: 18px;
        }

        @media (min-width: 900px) {
          .order-pkgs {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
        }

        .order-pkg {
          position: relative;
          display: flex;
          flex-direction: column;
          gap: 6px;
          text-align: left;
          padding: 18px 16px;
          border-radius: 14px;
          border: 1px solid var(--garis);
          background: #ffffff;
          color: var(--tinta);
          cursor: pointer;
          min-height: 110px;
          transition: border-color 0.2s ease, background 0.2s ease;
        }

        .order-pkg:hover {
          border-color: var(--biru);
        }

        .order-pkg[aria-pressed='true'] {
          border: 2px solid var(--biru);
          background: var(--biru-muda);
        }

        .order-pkg-name {
          font-weight: 600;
          font-size: 17px;
          color: var(--tinta);
        }

        .order-pkg-price {
          font-size: 14px;
          color: var(--abu);
        }

        .order-pkg-rec {
          align-self: flex-start;
          font-size: 11px;
          font-weight: 600;
          padding: 3px 8px;
          border-radius: 100px;
          background: var(--biru);
          color: #fff;
        }

        .order-nav {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          margin-top: 24px;
          flex-wrap: wrap;
        }

        .order-back {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          min-height: 44px;
          padding: 0 4px;
          font-size: 14px;
          font-weight: 500;
          color: var(--abu);
          background: none;
          border: none;
          cursor: pointer;
        }

        .order-back:hover {
          color: var(--tinta);
        }

        .order-next[disabled] {
          opacity: 0.4;
          cursor: not-allowed;
        }

        .order-summary {
          border-radius: 14px;
          background: var(--kertas);
          border: 1px solid var(--garis);
        }

        .order-row {
          display: grid;
          grid-template-columns: 1fr auto;
          gap: 4px 12px;
          padding: 12px 16px;
          border-bottom: 1px solid var(--garis);
        }

        .order-row:last-child {
          border-bottom: none;
        }

        .order-row-label {
          font-size: 13px;
          color: var(--abu);
          grid-column: 1 / 2;
        }

        .order-row-value {
          font-size: 15px;
          font-weight: 600;
          color: var(--tinta);
          grid-column: 1 / 2;
          line-height: 1.4;
        }

        .order-row-edit {
          grid-column: 2 / 3;
          grid-row: 1 / 3;
          align-self: center;
          font-size: 13px;
          font-weight: 500;
          color: var(--biru);
          background: none;
          border: none;
          cursor: pointer;
          min-height: 40px;
          padding: 0 4px;
        }

        .order-label {
          display: block;
          font-size: 14px;
          font-weight: 600;
          color: var(--tinta);
          margin: 20px 0 8px;
        }

        .order-textarea {
          width: 100%;
          min-height: 80px;
          padding: 12px 14px;
          border-radius: 12px;
          border: 1px solid var(--garis);
          background: var(--kertas);
          color: var(--tinta);
          font-family: var(--font-body);
          font-size: 15px;
          line-height: 1.5;
          resize: vertical;
        }

        .order-textarea:focus {
          outline: 2px solid var(--biru);
          outline-offset: 1px;
          border-color: transparent;
        }

        .order-send {
          margin-top: 18px;
          width: 100%;
          justify-content: center;
          min-height: 50px;
          font-size: 16px;
        }

        @media (min-width: 768px) {
          .order-send {
            width: auto;
          }
        }

        .order-note {
          font-size: 13px;
          color: var(--abu);
          margin: 12px 0 0;
          line-height: 1.45;
        }

        .order-restart {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          margin-top: 14px;
          font-size: 13px;
          color: var(--abu);
          background: none;
          border: none;
          cursor: pointer;
          min-height: 40px;
          padding: 0;
        }

        .order-restart:hover {
          color: var(--tinta);
        }
      `}</style>

      <Container>
        <div className="order-layout">
          {/* Kolom Kiri: Copy ajakan & Email */}
          <div className="order-intro-col">
            <h2 id="order-title">{contact.headline}</h2>
            <p className="order-intro-desc">{contact.supporting}</p>
            <div className="order-email-box">
              <Mail className="w-5 h-5" aria-hidden="true" />
              <div>
                <p className="order-email-label">{contact.emailLabel}</p>
                <a
                  href={`mailto:${contact.email}`}
                  className="order-email-link"
                  onClick={() => track('email_click', { location: 'pesan' })}
                >
                  {contact.email}
                </a>
              </div>
            </div>
          </div>

          {/* Kolom Kanan: Kartu Pesan dalam 3 Langkah */}
          <div className="order-card" ref={panelRef}>
            <div className="order-progress-top">
              <span className="order-progress-label" aria-live="polite">{progressLabel}</span>
            </div>
            <div
              className="order-bar"
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={3}
              aria-valuenow={completed}
              aria-label={progressLabel}
            >
              <div className="order-bar-fill" style={{ width: `${(completed / 3) * 100}%` }} />
            </div>
            <div className="order-steps">
              {t.steps.map((label, i) => {
                const n = i + 1;
                const done = completed >= n;
                const current = step === n;
                return (
                  <span key={label} className={`order-step-chip ${done ? 'is-done' : ''} ${current ? 'is-current' : ''}`}>
                    {done ? <Check className="w-3 h-3" aria-hidden="true" /> : <span aria-hidden="true">{n}</span>}
                    {label}
                  </span>
                );
              })}
            </div>

            {/* Langkah 1: Pilih Jenis Usaha */}
            {step === 1 && (
              <div>
                <p className="order-q">{t.q1}</p>
                <div className="order-options">
                  {seg.items.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      className="order-opt"
                      aria-pressed={segment === item.id}
                      onClick={() => chooseBusiness(item.id as SegmentId)}
                    >
                      <span>{item.label}</span>
                      <span className="order-opt-check" aria-hidden="true">
                        {segment === item.id && <Check className="w-3 h-3" />}
                      </span>
                    </button>
                  ))}
                  <button
                    type="button"
                    className="order-opt"
                    aria-pressed={otherBusiness}
                    onClick={() => chooseBusiness('lain')}
                  >
                    <span>{t.otherBusiness}</span>
                    <span className="order-opt-check" aria-hidden="true">
                      {otherBusiness && <Check className="w-3 h-3" />}
                    </span>
                  </button>
                </div>
              </div>
            )}

            {/* Langkah 2: Pilih Kebutuhan */}
            {step === 2 && (
              <div>
                {(segment || otherBusiness) && (
                  <div className="order-picked-badge">
                    <span>{t.usahaPicked.replace('{label}', businessLabel)}</span>
                    <button
                      type="button"
                      className="order-picked-change-btn"
                      onClick={() => goTo(1)}
                    >
                      {t.change}
                    </button>
                  </div>
                )}
                <p className="order-q">{t.q2}</p>
                <p className="order-hint">{t.q2hint}</p>
                <div className="order-options">
                  {orderedNeeds.map((n) => {
                    const on = needs.includes(n.id);
                    return (
                      <button
                        key={n.id}
                        type="button"
                        className="order-opt"
                        aria-pressed={on}
                        onClick={() => toggleNeed(n.id)}
                      >
                        <span>{n.label}</span>
                        <span className="order-opt-check" aria-hidden="true">
                          {on && <Check className="w-3 h-3" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
                <div className="order-nav">
                  <button type="button" className="order-back" onClick={() => goTo(1)}>
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" /> {t.back}
                  </button>
                  <button
                    type="button"
                    className="btn btn-primary order-next"
                    disabled={needs.length === 0}
                    onClick={() => goTo(timing ? 4 : 3)}
                  >
                    {t.next} <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}

            {/* Langkah 3: Waktu Mulai */}
            {step === 3 && (
              <div>
                <p className="order-q">{t.q3}</p>
                <div className="order-pkgs">
                  {(t.timingOptions || [
                    { id: 'secepatnya', label: locale === 'en' ? 'As soon as possible' : 'Secepatnya', desc: locale === 'en' ? 'Need a solution right away' : 'Butuh solusi segera' },
                    { id: 'bulan-ini', label: locale === 'en' ? 'This month' : 'Bulan ini', desc: locale === 'en' ? 'Within the next few weeks' : 'Dalam beberapa minggu ke depan' },
                    { id: 'lihat-lihat', label: locale === 'en' ? 'Just browsing' : 'Masih lihat-lihat', desc: locale === 'en' ? 'Want to see an estimate and overview first' : 'Mau tahu gambaran dan estimasi dulu' }
                  ]).map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      className="order-pkg"
                      aria-pressed={timing === item.label}
                      onClick={() => chooseTiming(item.label)}
                    >
                      {idx === 0 && <span className="order-pkg-rec">{locale === 'en' ? 'Popular' : 'Banyak dipilih'}</span>}
                      <span className="order-pkg-name">{item.label}</span>
                      <span className="order-pkg-price">{item.desc}</span>
                    </button>
                  ))}
                </div>
                <div className="order-nav">
                  <button type="button" className="order-back" onClick={() => goTo(2)}>
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" /> {t.back}
                  </button>
                </div>
              </div>
            )}

            {/* Langkah 4: Ringkasan */}
            {step === 4 && (
              <div>
                <p className="order-q">{t.summaryTitle}</p>
                <div className="order-summary" style={{ marginTop: 16 }}>
                  <div className="order-row">
                    <span className="order-row-label">{t.summaryBusiness}</span>
                    <span className="order-row-value">{businessLabel}</span>
                    <button type="button" className="order-row-edit" onClick={() => goTo(1)}>
                      {t.change}
                    </button>
                  </div>
                  <div className="order-row">
                    <span className="order-row-label">{t.summaryNeeds}</span>
                    <span className="order-row-value">{needLabels}</span>
                    <button type="button" className="order-row-edit" onClick={() => goTo(2)}>
                      {t.change}
                    </button>
                  </div>
                  <div className="order-row">
                    <span className="order-row-label">{t.summaryTiming || (locale === 'en' ? 'Timing' : 'Waktu mulai')}</span>
                    <span className="order-row-value">
                      {timing || (locale === 'en' ? 'As soon as possible' : 'Secepatnya')}
                    </span>
                    <button type="button" className="order-row-edit" onClick={() => goTo(3)}>
                      {t.change}
                    </button>
                  </div>
                  {pkgItem && (
                    <div className="order-row">
                      <span className="order-row-label">{t.summaryPackage}</span>
                      <span className="order-row-value">
                        {pkgItem.name}
                      </span>
                    </div>
                  )}
                </div>

                <label className="order-label" htmlFor="order-problem">
                  {t.problemLabel}
                </label>
                <textarea
                  id="order-problem"
                  className="order-textarea"
                  maxLength={300}
                  placeholder={t.problemPlaceholder}
                  value={problem}
                  onChange={(e) => setProblem(e.target.value)}
                />

                <TombolWA
                  asLink
                  sumber="order_flow"
                  pesan={decodeURIComponent(waUrl.split('text=')[1] || '')}
                  className="btn btn-primary order-send"
                  onClick={() =>
                    track('order_submit', {
                      segment: segment ?? 'lain',
                      package: pkg ?? 'belum',
                    })
                  }
                >
                  {t.send}
                </TombolWA>
                <p className="order-note">{t.sendNote}</p>
                <button type="button" className="order-restart" onClick={restart}>
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" /> {t.restart}
                </button>
              </div>
            )}
          </div>
        </div>
      </Container>
    </Section>
  );
}
