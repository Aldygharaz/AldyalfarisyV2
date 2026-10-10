import { useState } from 'react';
import { Calculator, Plus, Minus, Check } from 'lucide-react';
import { useLocale } from '../context/LocaleContext';
import { content } from '../locales/content';

const TIME_OPTIONS = [
  { val: 0.25, labelId: '15 menit', labelEn: '15 min' },
  { val: 0.5, labelId: '30 menit', labelEn: '30 min' },
  { val: 1.0, labelId: '1 jam', labelEn: '1 hour' },
  { val: 2.0, labelId: '2 jam atau lebih', labelEn: '2 hours or more' },
];

export default function Hitung() {
  const { locale } = useLocale();
  const isEn = locale === 'en';
  const t = content[locale].calc;

  const [hours, setHours] = useState(0.5);
  const [people, setPeople] = useState(1);
  const [added, setAdded] = useState(false);

  const jamSebulan = Math.round(hours * people * 26);
  const hariKerja = (jamSebulan / 8).toFixed(1);

  return (
    <div style={{ marginTop: '24px', padding: '16px', background: '#F8FAFC', borderRadius: '14px', border: '1px solid #E2E8F0' }}>
      <h3 style={{ margin: '0 0 10px', fontSize: '15px', fontWeight: 700, color: '#0F172A', display: 'flex', alignItems: 'center', gap: '6px' }}>
        <Calculator size={16} style={{ color: '#2563EB' }} />
        <span>{t.title}</span>
      </h3>

      <p style={{ margin: '0 0 6px', fontSize: '13px', color: '#64748B' }}>{t.q1}</p>
      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '12px' }}>
        {TIME_OPTIONS.map((opt) => (
          <button
            key={opt.val}
            type="button"
            onClick={() => { setHours(opt.val); setAdded(false); }}
            style={{
              padding: '4px 10px',
              borderRadius: '999px',
              border: '1px solid #CBD5E1',
              background: hours === opt.val ? '#2563EB' : '#FFFFFF',
              color: hours === opt.val ? '#FFFFFF' : '#0F172A',
              fontSize: '12px',
              fontWeight: 500,
              cursor: 'pointer',
            }}
          >
            {isEn ? opt.labelEn : opt.labelId}
          </button>
        ))}
      </div>

      <p style={{ margin: '0 0 6px', fontSize: '13px', color: '#64748B' }}>{t.q2}</p>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
        <button
          type="button"
          onClick={() => { setPeople((p) => Math.max(1, p - 1)); setAdded(false); }}
          style={{ width: '28px', height: '28px', borderRadius: '6px', border: '1px solid #CBD5E1', background: '#FFFFFF', cursor: 'pointer' }}
        >
          <Minus size={12} />
        </button>
        <span style={{ fontSize: '13px', fontWeight: 700 }}>{people} {isEn ? 'people' : 'orang'}</span>
        <button
          type="button"
          onClick={() => { setPeople((p) => Math.min(10, p + 1)); setAdded(false); }}
          style={{ width: '28px', height: '28px', borderRadius: '6px', border: '1px solid #CBD5E1', background: '#FFFFFF', cursor: 'pointer' }}
        >
          <Plus size={12} />
        </button>
      </div>

      <div style={{ padding: '10px 14px', background: '#FFFFFF', borderRadius: '10px', border: '1px solid #E2E8F0', marginBottom: '10px' }}>
        <p style={{ margin: '0', fontSize: '16px', fontWeight: 700, color: '#2563EB' }}>
          {t.resultPrefix} {jamSebulan} {t.resultSuffix}
        </p>
        <p style={{ margin: '2px 0 0', fontSize: '12px', color: '#64748B' }}>
          {t.days.replace('{d}', hariKerja)} - {t.note}
        </p>
      </div>

      <button
        type="button"
        onClick={() => setAdded(true)}
        style={{
          padding: '6px 14px',
          borderRadius: '8px',
          background: added ? '#059669' : '#2563EB',
          color: '#FFFFFF',
          fontSize: '12px',
          fontWeight: 600,
          border: 'none',
          cursor: 'pointer',
          display: 'inline-flex',
          alignItems: 'center',
          gap: '4px',
        }}
      >
        {added ? <Check size={13} /> : <Plus size={13} />}
        <span>{added ? t.added : t.add}</span>
      </button>
    </div>
  );
}
