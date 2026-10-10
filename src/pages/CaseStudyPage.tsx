import { useState, useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  MessageCircle,
  ChevronRight,
  Sparkles,
  Info,
} from 'lucide-react';
import { getCaseStudy, type CaseStudyData } from '../lib/caseStudies';
import { Link, useRouter } from '../lib/router';
import { Section, Container, TombolWA } from '../ui';
import { Button } from '../ui/Button';
import { DemoEmbed } from '../ui/DemoEmbed';
import BrowserFrame from '../sections/Etalase/BrowserFrame';
import Navigation from '../sections/Navigation';
import Footer from '../sections/Footer';
import WhatsAppModal from '../ui/WhatsAppModal';

interface CaseStudyPageProps {
  slug: string;
  locale: 'id' | 'en';
}

export default function CaseStudyPage({ slug, locale }: CaseStudyPageProps) {
  const { navigate } = useRouter();
  const caseData: CaseStudyData | undefined = getCaseStudy(slug);
  const [isDemoOpen, setIsDemoOpen] = useState(false);
  const isEn = locale === 'en';

  useEffect(() => {
    if (caseData) {
      const pageTitle = `${caseData.caseTitle[locale]} | Aldy Alfarisy`;
      document.title = pageTitle;
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute('content', caseData.summary[locale]);
      }
    }
  }, [caseData, locale]);

  if (!caseData) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--kertas)' }}>
        <Navigation />
        <Container style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', padding: '80px 20px', textAlign: 'center' }}>
          <h1 style={{ fontSize: '32px', fontWeight: 700, margin: '0 0 16px' }}>
            {isEn ? 'Case Study Not Found' : 'Studi Kasus Tidak Ditemukan'}
          </h1>
          <p style={{ color: 'var(--abu)', maxWidth: '440px', margin: '0 0 28px', lineHeight: 1.6 }}>
            {isEn
              ? 'The case study you are looking for does not exist or has been moved.'
              : 'Studi kasus yang Anda cari tidak tersedia atau alamat tautan telah berpindah.'}
          </p>
          <Button variant="utama" size="normal" onClick={() => navigate(isEn ? '/en' : '/')}>
            <ArrowLeft size={16} />
            <span>{isEn ? 'Back to Home' : 'Kembali ke Beranda'}</span>
          </Button>
        </Container>
        <Footer />
      </div>
    );
  }

  const relatedDemos = caseData.related
    .map((relSlug) => getCaseStudy(relSlug))
    .filter((d): d is CaseStudyData => !!d);

  return (
    <div className="case-study-root" style={{ background: 'var(--kertas)', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navigation />

      <main id="main" style={{ flex: 1 }}>
        {/* HERO SECTION (R3: padding-top memperhitungkan nav fixed) */}
        <Section tone="putih" style={{ paddingTop: 'calc(var(--tinggi-nav, 72px) + 32px)', paddingBottom: '56px', borderBottom: '1px solid var(--garis)' }}>
          <Container>
            {/* Breadcrumb */}
            <nav aria-label="Breadcrumb" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', color: 'var(--abu)', marginBottom: '24px', minHeight: '44px' }}>
              <Link href={isEn ? '/en' : '/'} style={{ color: 'var(--abu)', textDecoration: 'none', padding: '10px 8px', minHeight: '44px', minWidth: '44px', display: 'inline-flex', alignItems: 'center' }}>
                {isEn ? 'Home' : 'Beranda'}
              </Link>
              <ChevronRight size={14} style={{ opacity: 0.6 }} />
              <Link href={isEn ? '/en#work' : '/#work'} style={{ color: 'var(--abu)', textDecoration: 'none', padding: '10px 8px', minHeight: '44px', minWidth: '44px', display: 'inline-flex', alignItems: 'center' }}>
                {isEn ? 'Live Systems' : 'Contoh sistem'}
              </Link>
              <ChevronRight size={14} style={{ opacity: 0.6 }} />
              <span style={{ color: 'var(--tinta)', fontWeight: 500, padding: '10px 4px', minHeight: '44px', display: 'inline-flex', alignItems: 'center' }} aria-current="page">
                {caseData.title[locale]}
              </span>
            </nav>

            <div style={{ maxWidth: '860px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px', flexWrap: 'wrap' }}>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    background: 'var(--biru-muda)',
                    color: 'var(--biru)',
                    fontSize: '13px',
                    fontWeight: 600,
                    padding: '4px 12px',
                    borderRadius: '999px',
                  }}
                >
                  <Sparkles size={13} />
                  <span>{caseData.businessType[locale]}</span>
                </span>
                <span style={{ fontSize: '13.5px', color: 'var(--abu)', fontWeight: 500 }}>
                  {caseData.role[locale]}
                </span>
              </div>

              <h1
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(28px, 4.4vw, 44px)',
                  fontWeight: 700,
                  color: 'var(--tinta)',
                  lineHeight: 1.2,
                  margin: '0 0 20px',
                  letterSpacing: '-0.02em',
                }}
              >
                {caseData.caseTitle[locale]}
              </h1>

              {/* V34: Subjudul memakai role / kalimat ringkas yang tidak mengulang judul */}
              <p
                style={{
                  fontSize: '17px',
                  lineHeight: 1.6,
                  color: 'var(--abu)',
                  margin: '0 0 32px',
                  maxWidth: '720px',
                }}
              >
                {caseData.made[locale].split('.')[0] + '.'}
              </p>

              {/* B7 & B8: Aksi Utama */}
              <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', alignItems: 'flex-start' }}>
                <div>
                  <Button
                    variant="utama"
                    size="normal"
                    href={caseData.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    icon={<ArrowUpRight size={16} />}
                    iconPosition="right"
                  >
                    {isEn ? 'Open demo' : 'Buka demonya'}
                  </Button>
                  <small style={{ fontSize: '13px', color: 'var(--abu)', display: 'block', marginTop: '6px' }}>
                    {isEn ? 'Opens in a new tab. Sample data, safe to try.' : 'Terbuka di tab baru. Data contoh, aman dicoba.'}
                  </small>
                </div>

                <TombolWA
                  sumber={`kasus_${caseData.slug}`}
                  demo={caseData.title[locale]}
                  icon={<MessageCircle size={16} />}
                  iconPosition="left"
                >
                  {isEn ? 'Ask about this system' : 'Tanya soal sistem seperti ini'}
                </TombolWA>
              </div>
            </div>
          </Container>
        </Section>

        {/* DEMO PREVIEW BROWSER / INTERACTIVE MODAL */}
        <Section tone="kertas" style={{ padding: '48px 0' }}>
          <Container>
            {isDemoOpen ? (
              <div style={{ borderRadius: '14px', overflow: 'hidden', boxShadow: '0 20px 50px rgba(0,0,0,0.15)' }}>
                <DemoEmbed
                  project={{
                    id: caseData.id,
                    title: caseData.title[locale],
                    link: caseData.link,
                    poster: caseData.poster,
                  }}
                  onClose={() => setIsDemoOpen(false)}
                />
              </div>
            ) : (
              <div style={{ borderRadius: '14px', overflow: 'hidden', boxShadow: '0 16px 40px rgba(0,0,0,0.08)' }}>
                <BrowserFrame
                  id={caseData.id}
                  domain={caseData.domain}
                  poster={caseData.poster800 || caseData.poster}
                  videoWebm={caseData.videoWebm}
                  videoMp4={caseData.videoMp4}
                  isActive={true}
                  isSectionVisible={true}
                  liveBadge={isEn ? 'Live System' : 'Bisa dicoba'}
                  title={caseData.title[locale]}
                  isOnline={true}
                />
              </div>
            )}
          </Container>
        </Section>

        {/* CERITA: SITUASI, YANG DIBUAT, HASIL */}
        <Section tone="putih" style={{ padding: 'max(76px, var(--ruang-bagian, 96px)) 0' }}>
          <Container>
            <div className="case-study-grid">
              {/* Kolom Kiri: 8 Kolom Pembahasan */}
              <div className="case-study-main-col" style={{ display: 'flex', flexDirection: 'column', gap: '48px' }}>
                {/* 1. Situasi */}
                <div>
                  <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '22px', fontWeight: 600, color: 'var(--tinta)', margin: '0 0 14px' }}>
                    1. {isEn ? 'The Situation' : 'Situasinya'}
                  </h2>
                  <p style={{ fontSize: '16px', lineHeight: 1.7, color: 'var(--abu)', margin: 0 }}>
                    {caseData.situation[locale]}
                  </p>
                </div>

                {/* 2. Yang Saya Buat */}
                <div>
                  <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '22px', fontWeight: 600, color: 'var(--tinta)', margin: '0 0 14px' }}>
                    2. {isEn ? 'What Was Built' : 'Yang saya buat'}
                  </h2>
                  <p style={{ fontSize: '16px', lineHeight: 1.7, color: 'var(--abu)', margin: 0 }}>
                    {caseData.made[locale]}
                  </p>
                </div>

                {/* 3. Layar Beranotasi (hanya tampil jika minimal ada 2 gambar berbeda, V33) */}
                {caseData.screens && caseData.screens.length >= 2 && (
                  <div>
                    <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '22px', fontWeight: 600, color: 'var(--tinta)', margin: '0 0 20px' }}>
                      3. {isEn ? 'Interface Walkthrough' : 'Tangkapan layar sistem'}
                    </h2>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
                      {caseData.screens.map((screen, idx) => (
                        <div
                          key={idx}
                          style={{
                            background: 'var(--kertas)',
                            border: '1px solid var(--garis)',
                            borderRadius: '12px',
                            overflow: 'hidden',
                            padding: '16px',
                          }}
                        >
                          <div style={{ position: 'relative', borderRadius: '8px', overflow: 'hidden', background: '#000' }}>
                            <img
                              src={screen.src}
                              alt={screen.alt[locale]}
                              style={{ width: '100%', height: 'auto', display: 'block' }}
                            />
                            {/* Titik Anotasi Desktop */}
                            {screen.notes.map((note, nIdx) => (
                              <div
                                key={nIdx}
                                style={{
                                  position: 'absolute',
                                  left: `${note.x}%`,
                                  top: `${note.y}%`,
                                  transform: 'translate(-50%, -50%)',
                                  width: '26px',
                                  height: '26px',
                                  borderRadius: '50%',
                                  background: 'var(--biru)',
                                  color: '#ffffff',
                                  display: 'grid',
                                  placeItems: 'center',
                                  fontSize: '13px',
                                  fontWeight: 700,
                                  boxShadow: '0 0 0 4px rgba(255,255,255,0.85)',
                                  cursor: 'default',
                                }}
                                title={note.text[locale]}
                              >
                                {nIdx + 1}
                              </div>
                            ))}
                          </div>

                          {/* Keterangan & Catatan Anotasi */}
                          <div style={{ marginTop: '14px' }}>
                            <p style={{ fontSize: '14px', fontWeight: 600, color: 'var(--tinta)', margin: '0 0 8px' }}>
                              {screen.caption[locale]}
                            </p>
                            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '6px' }}>
                              {screen.notes.map((note, nIdx) => (
                                <li key={nIdx} style={{ fontSize: '13px', color: 'var(--abu)', display: 'flex', gap: '8px', alignItems: 'center' }}>
                                  <span style={{ width: '18px', height: '18px', borderRadius: '50%', background: 'var(--biru)', color: '#fff', fontSize: '10.5px', fontWeight: 700, display: 'inline-grid', placeItems: 'center', flexShrink: 0 }}>
                                    {nIdx + 1}
                                  </span>
                                  <span>{note.text[locale]}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Setelahnya */}
                <div>
                  <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '22px', fontWeight: 600, color: 'var(--tinta)', margin: '0 0 14px' }}>
                    {caseData.screens && caseData.screens.length >= 2 ? '4. ' : '3. '}{isEn ? 'The Result' : 'Setelahnya'}
                  </h2>
                  <p style={{ fontSize: '16px', lineHeight: 1.7, color: 'var(--abu)', margin: 0 }}>
                    {caseData.aftermath[locale]}
                  </p>
                </div>

                {/* Cara Mencobanya */}
                <div style={{ background: 'var(--kertas)', border: '1px solid var(--garis)', borderRadius: '12px', padding: '24px' }}>
                  <h3 style={{ fontSize: '17px', fontWeight: 600, color: 'var(--tinta)', margin: '0 0 12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Info size={18} style={{ color: 'var(--biru)' }} />
                    <span>{isEn ? 'How to test this demo' : 'Cara mencobanya di demo'}</span>
                  </h3>
                  <ol style={{ paddingLeft: '20px', margin: 0, display: 'grid', gap: '10px', fontSize: '14.5px', color: 'var(--tinta)', lineHeight: 1.5 }}>
                    {caseData.tryIt[locale].map((step, idx) => (
                      <li key={idx}>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                  <div style={{ marginTop: '18px' }}>
                    <Button
                      variant="utama"
                      size="kecil"
                      href={caseData.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      icon={<ArrowUpRight size={14} />}
                      iconPosition="right"
                    >
                      <span>{isEn ? 'Open demo' : 'Buka demonya'}</span>
                    </Button>
                  </div>
                </div>
              </div>

              {/* Kolom Kanan: 4 Kolom Detail Teknis & Spesifikasi */}
              <div className="case-study-side-col" style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
                {/* Metrik Keunggulan */}
                <div style={{ background: 'var(--kertas)', border: '1px solid var(--garis)', borderRadius: '12px', padding: '20px' }}>
                  <h3 style={{ fontSize: '14.5px', fontWeight: 600, color: 'var(--tinta)', margin: '0 0 14px' }}>
                    {isEn ? 'Key Capabilities' : 'Keunggulan utama'}
                  </h3>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '10px' }}>
                    {caseData.metrics[locale].map((metric, idx) => (
                      <li key={idx} style={{ display: 'flex', gap: '8px', fontSize: '13.5px', color: 'var(--tinta)', lineHeight: 1.4 }}>
                        <Check size={16} style={{ color: '#059669', flexShrink: 0, marginTop: '2px' }} />
                        <span>{metric}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Cocok Untuk */}
                <div style={{ background: 'var(--kertas)', border: '1px solid var(--garis)', borderRadius: '12px', padding: '20px' }}>
                  <h3 style={{ fontSize: '14.5px', fontWeight: 600, color: 'var(--tinta)', margin: '0 0 10px' }}>
                    {isEn ? 'Suitable For' : 'Cocok untuk'}
                  </h3>
                  <p style={{ fontSize: '14px', color: 'var(--abu)', margin: 0, lineHeight: 1.5 }}>
                    {caseData.suitable[locale]}
                  </p>
                </div>

                {/* Lapisan Teknis */}
                <div style={{ background: 'var(--kertas)', border: '1px solid var(--garis)', borderRadius: '12px', padding: '20px' }}>
                  <h3 style={{ fontSize: '14.5px', fontWeight: 600, color: 'var(--tinta)', margin: '0 0 10px' }}>
                    {isEn ? 'Tech Architecture' : 'Arsitektur teknis'}
                  </h3>
                  <p style={{ fontSize: '13px', color: 'var(--abu)', margin: '0 0 14px', lineHeight: 1.5 }}>
                    {caseData.techDecision[locale]}
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {caseData.stack.map((stk) => (
                      <span
                        key={stk}
                        style={{
                          fontSize: '13px',
                          background: '#ffffff',
                          border: '1px solid var(--garis)',
                          padding: '3px 8px',
                          borderRadius: '6px',
                          color: 'var(--tinta)',
                        }}
                      >
                        {stk}
                      </span>
                    ))}
                  </div>
                </div>

                {/* CTA WhatsApp Box */}
                <div
                  style={{
                    background: 'var(--biru-muda)',
                    border: '1px solid rgba(37, 99, 235, 0.2)',
                    borderRadius: '12px',
                    padding: '20px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '12px',
                  }}
                >
                  <h3 style={{ fontSize: '15px', fontWeight: 600, color: 'var(--biru)', margin: 0 }}>
                    {isEn ? 'Want a similar system?' : 'Usaha Anda butuh yang mirip?'}
                  </h3>
                  <p style={{ fontSize: '13.5px', color: 'var(--tinta)', margin: 0, lineHeight: 1.5 }}>
                    {isEn
                      ? 'Discuss your workflow requirements directly with Aldy on WhatsApp.'
                      : 'Ceritakan alur kerja usaha Anda langsung ke Aldy di WhatsApp.'}
                  </p>
                  <TombolWA
                    sumber={`kasus_bawah_${caseData.slug}`}
                    demo={caseData.title[locale]}
                    size="kecil"
                    icon={<MessageCircle size={15} />}
                    iconPosition="left"
                  >
                    {isEn ? 'Chat on WhatsApp' : 'Tanya di WhatsApp'}
                  </TombolWA>
                </div>
              </div>
            </div>
          </Container>
        </Section>

        {/* CONTOH SISTEM TERKAIT */}
        {relatedDemos.length > 0 && (
          <Section tone="kertas" style={{ padding: 'max(76px, var(--ruang-bagian, 96px)) 0', borderTop: '1px solid var(--garis)' }}>
            <Container>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '24px', fontWeight: 600, color: 'var(--tinta)', margin: '0 0 24px' }}>
                {isEn ? 'Other Systems You Might Explore' : 'Contoh sistem lain yang mirip'}
              </h2>
              <div className="case-study-related-grid">
                {relatedDemos.map((rel) => (
                  <div
                    key={rel.slug}
                    style={{
                      background: '#ffffff',
                      border: '1px solid var(--garis)',
                      borderRadius: '12px',
                      padding: '24px',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      gap: '16px',
                    }}
                  >
                    <div>
                      <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--biru)', letterSpacing: '0.04em' }}>
                        {rel.businessType[locale]}
                      </span>
                      <h3 style={{ fontSize: '18px', fontWeight: 600, color: 'var(--tinta)', margin: '6px 0 8px' }}>
                        {rel.title[locale]}
                      </h3>
                      <p style={{ fontSize: '14px', color: 'var(--abu)', margin: 0, lineHeight: 1.5 }}>
                        {rel.summary[locale]}
                      </p>
                    </div>

                    <Link
                      href={isEn ? `/en/contoh/${rel.slug}` : `/contoh/${rel.slug}`}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        fontSize: '13.5px',
                        fontWeight: 600,
                        color: 'var(--biru)',
                        textDecoration: 'none',
                        minHeight: '44px',
                        minWidth: '44px',
                        padding: '10px 0',
                      }}
                    >
                      <span>{isEn ? 'View case study' : 'Baca studi kasus'}</span>
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                ))}
              </div>
            </Container>
          </Section>
        )}
      </main>

      <Footer />
      <WhatsAppModal />

      <style>{`
        .case-study-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 32px;
          width: 100%;
        }
        .case-study-main-col {
          grid-column: span 1;
          width: 100%;
          min-width: 0;
        }
        .case-study-side-col {
          grid-column: span 1;
          width: 100%;
          min-width: 0;
        }
        @media (min-width: 1024px) {
          .case-study-grid {
            grid-template-columns: repeat(12, 1fr);
            gap: 40px;
          }
          .case-study-main-col {
            grid-column: span 8;
          }
          .case-study-side-col {
            grid-column: span 4;
          }
        }
        .case-study-related-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 20px;
          width: 100%;
        }
        @media (min-width: 640px) {
          .case-study-related-grid {
            grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          }
        }
      `}</style>
    </div>
  );
}
