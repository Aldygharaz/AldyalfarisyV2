import { useState, useId } from 'react';
import { Sparkles, Clock, Users, Percent, MessageCircle } from 'lucide-react';
import { useLocale } from '../context/LocaleContext';
import { content } from '../locales/content';
import { track } from '../lib/analytics';
import { TombolWA } from '../ui/TombolWA';

export default function Hitung() {
  const { locale } = useLocale();
  const t = content[locale].calc;

  // Nilai default: 6 jam/minggu, 1 orang, 50%
  const [hours, setHours] = useState<number>(6);
  const [people, setPeople] = useState<number>(1);
  const [share, setShare] = useState<number>(50);

  const hoursId = useId();
  const peopleId = useId();
  const shareId = useId();

  // Rumus: jam per bulan = jam per minggu * orang * 4.3
  const totalHoursMonth = Math.round(hours * people * 4.3);
  const savedHoursMonth = Math.round(totalHoursMonth * (share / 100));

  const resultText = t.result.replace('{x}', String(totalHoursMonth));
  const savedText = t.saved
    .replace('{p}', String(share))
    .replace('{y}', String(savedHoursMonth));

  const waMessage = t.waText
    .replace('{h}', String(hours))
    .replace('{o}', String(people))
    .replace('{x}', String(totalHoursMonth));

  return (
    <div className="hitung-section" style={{ marginTop: '48px', paddingTop: '40px', borderTop: '1px solid var(--garis)', width: '100%' }}>
      <div
        style={{
          background: '#ffffff',
          border: '1px solid var(--garis)',
          borderRadius: '16px',
          padding: 'clamp(24px, 4vw, 40px)',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.04)',
          width: '100%',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
          <Sparkles size={16} style={{ color: 'var(--biru)' }} />
          <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--biru)', letterSpacing: 0, textTransform: 'none' }}>
            {locale === 'en' ? 'Time calculator' : 'Kalkulator waktu'}
          </span>
        </div>

        <h3
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(20px, 3.2vw, 28px)',
            fontWeight: 700,
            color: 'var(--tinta)',
            margin: '0 0 28px',
          }}
        >
          {t.title}
        </h3>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '32px' }}>
          {/* Input 1: Jam per minggu */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
              <label htmlFor={hoursId} style={{ fontSize: '14.5px', fontWeight: 500, color: 'var(--tinta)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Clock size={16} style={{ color: 'var(--abu)' }} />
                <span>{t.hours}</span>
              </label>
              <span style={{ fontSize: '16px', fontWeight: 700, color: 'var(--biru)', whiteSpace: 'nowrap', minWidth: '88px', textAlign: 'right' }}>
                {hours} {locale === 'en' ? 'hrs/wk' : 'jam/mg'}
              </span>
            </div>
            <input
              id={hoursId}
              type="range"
              min="1"
              max="40"
              value={hours}
              onChange={(e) => setHours(Number(e.target.value))}
              style={{ width: '100%', minHeight: '44px', height: '44px', cursor: 'pointer', accentColor: 'var(--biru)' }}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', color: 'var(--abu)', marginTop: '4px' }}>
              <span>1 jam</span>
              <span>40 jam</span>
            </div>
          </div>

          {/* Input 2: Jumlah orang */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
              <label htmlFor={peopleId} style={{ fontSize: '14.5px', fontWeight: 500, color: 'var(--tinta)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Users size={16} style={{ color: 'var(--abu)' }} />
                <span>{t.people}</span>
              </label>
              <span style={{ fontSize: '16px', fontWeight: 700, color: 'var(--biru)', whiteSpace: 'nowrap', minWidth: '88px', textAlign: 'right' }}>
                {people} {locale === 'en' ? 'people' : 'orang'}
              </span>
            </div>
            <input
              id={peopleId}
              type="range"
              min="1"
              max="20"
              value={people}
              onChange={(e) => setPeople(Number(e.target.value))}
              style={{ width: '100%', minHeight: '44px', height: '44px', cursor: 'pointer', accentColor: 'var(--biru)' }}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', color: 'var(--abu)', marginTop: '4px' }}>
              <span>1 orang</span>
              <span>20 orang</span>
            </div>
          </div>

          {/* Input 3: Bagian dibantu sistem */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
              <label htmlFor={shareId} style={{ fontSize: '14.5px', fontWeight: 500, color: 'var(--tinta)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Percent size={16} style={{ color: 'var(--abu)' }} />
                <span>{t.share}</span>
              </label>
              <span style={{ fontSize: '16px', fontWeight: 700, color: 'var(--biru)', whiteSpace: 'nowrap', minWidth: '88px', textAlign: 'right' }}>
                {share}%
              </span>
            </div>
            <input
              id={shareId}
              type="range"
              min="10"
              max="80"
              step="5"
              value={share}
              onChange={(e) => setShare(Number(e.target.value))}
              style={{ width: '100%', minHeight: '44px', height: '44px', cursor: 'pointer', accentColor: 'var(--biru)' }}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', color: 'var(--abu)', marginTop: '4px' }}>
              <span>10%</span>
              <span>80%</span>
            </div>
          </div>
        </div>

        {/* Kotak Hasil Hitungan */}
        <div
          style={{
            marginTop: '32px',
            padding: '24px',
            background: 'var(--kertas)',
            borderRadius: '12px',
            border: '1px solid var(--garis)',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
          }}
        >
          <p style={{ fontSize: '16px', fontWeight: 600, color: 'var(--tinta)', margin: 0, lineHeight: 1.5 }}>
            {resultText}
          </p>
          <p style={{ fontSize: '15.5px', color: '#1E3A8A', margin: 0, lineHeight: 1.5, fontWeight: 500 }}>
            {savedText}
          </p>
          <span style={{ fontSize: '13px', color: 'var(--abu)', fontStyle: 'italic' }}>
            {t.note}
          </span>

          <div style={{ marginTop: '12px' }}>
            <TombolWA
              sumber="hitung"
              pesan={waMessage}
              icon={<MessageCircle size={16} />}
              iconPosition="left"
              onClick={() => track('wa_click', { location: 'hitung', hours, people, share })}
            >
              <span>{t.send}</span>
            </TombolWA>
          </div>
        </div>
      </div>
    </div>
  );
}
