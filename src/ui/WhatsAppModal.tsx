import { useState, useEffect, useRef } from 'react';
import QRCode from 'qrcode';
import { X, Copy, Check, ExternalLink, MessageCircle } from 'lucide-react';
import { useLocale } from '../context/LocaleContext';

export interface WaModalPayload {
  text: string;
  phone?: string;
  source?: string;
}

const DEFAULT_PHONE = '6281410538887';

export default function WhatsAppModal() {
  const { locale } = useLocale();
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [phone, setPhone] = useState(DEFAULT_PHONE);
  const [qrDataUrl, setQrDataUrl] = useState('');
  const [copied, setCopied] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);

  const t = {
    id: {
      title: 'Lanjutkan di HP Anda',
      subtitle: 'Pindai kode ini dengan kamera HP untuk membuka WhatsApp dengan pesan yang sudah disiapkan.',
      openWeb: 'Buka WhatsApp Web',
      copy: 'Salin pesan',
      copied: 'Pesan tersalin',
      close: 'Tutup',
      editHint: 'Pesan bisa Anda edit sebelum dikirim:',
    },
    en: {
      title: 'Continue on your phone',
      subtitle: 'Scan this code with your phone camera to open WhatsApp with the message ready.',
      openWeb: 'Open WhatsApp Web',
      copy: 'Copy message',
      copied: 'Message copied',
      close: 'Close',
      editHint: 'You can edit this message before sending:',
    },
  }[locale];

  useEffect(() => {
    const handleOpenModal = (e: CustomEvent<WaModalPayload>) => {
      const payload = e.detail;
      setMessage(payload.text || '');
      setPhone(payload.phone || DEFAULT_PHONE);
      setCopied(false);
      setIsOpen(true);
    };

    window.addEventListener('open-wa-modal', handleOpenModal as EventListener);
    return () => {
      window.removeEventListener('open-wa-modal', handleOpenModal as EventListener);
    };
  }, []);

  // Generate QR Code saat message atau phone berubah
  useEffect(() => {
    if (!isOpen) return;
    const waUrl = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    QRCode.toDataURL(waUrl, {
      width: 220,
      margin: 2,
      color: {
        dark: '#0F1B2D',
        light: '#FFFFFF',
      },
    })
      .then((url) => setQrDataUrl(url))
      .catch((err) => console.error('Gagal membuat QR WhatsApp:', err));
  }, [isOpen, message, phone]);

  // Keyboard navigation: Escape menutup modal, fokus awal
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  if (!isOpen) return null;

  const waWebUrl = `https://web.whatsapp.com/send?phone=${phone}&text=${encodeURIComponent(message)}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // fallback
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="wa-modal-title"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        background: 'rgba(15, 27, 45, 0.72)',
        backdropFilter: 'blur(6px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) setIsOpen(false);
      }}
    >
      <div
        ref={dialogRef}
        style={{
          background: '#ffffff',
          borderRadius: '20px',
          maxWidth: '520px',
          width: '100%',
          padding: '28px',
          boxShadow: '0 24px 60px rgba(0, 0, 0, 0.25)',
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          gap: '20px',
          color: '#0F1B2D',
        }}
      >
        {/* Tombol Tutup */}
        <button
          type="button"
          onClick={() => setIsOpen(false)}
          aria-label={t.close}
          style={{
            position: 'absolute',
            top: '20px',
            right: '20px',
            background: 'rgba(15, 27, 45, 0.05)',
            border: 'none',
            borderRadius: '50%',
            width: '36px',
            height: '36px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            color: '#4B5563',
          }}
        >
          <X size={18} />
        </button>

        {/* Kepala Dialog */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div
            style={{
              width: '42px',
              height: '42px',
              borderRadius: '12px',
              background: '#25D366',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ffffff',
              flexShrink: 0,
            }}
          >
            <MessageCircle size={22} />
          </div>
          <div>
            <h3
              id="wa-modal-title"
              style={{
                margin: 0,
                fontSize: '18px',
                fontFamily: 'var(--font-display)',
                fontWeight: 600,
                color: '#0F1B2D',
              }}
            >
              {t.title}
            </h3>
            <p style={{ margin: '3px 0 0', fontSize: '13px', color: '#6B7280', lineHeight: 1.4 }}>
              {t.subtitle}
            </p>
          </div>
        </div>

        {/* Konten Tengah: QR Code & Pesan */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '180px 1fr',
            gap: '20px',
            alignItems: 'start',
          }}
        >
          {/* Box QR Code */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '12px',
              background: '#F9FAFB',
              border: '1px solid #E5E7EB',
              borderRadius: '14px',
            }}
          >
            {qrDataUrl ? (
              <img
                src={qrDataUrl}
                alt="QR Code WhatsApp"
                style={{ width: '156px', height: '156px', display: 'block', borderRadius: '8px' }}
              />
            ) : (
              <div style={{ width: '156px', height: '156px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ fontSize: '12px', color: '#9CA3AF' }}>Membuat QR...</span>
              </div>
            )}
            <span style={{ fontSize: '11px', color: '#6B7280', marginTop: '6px', textAlign: 'center' }}>
              Scan via HP
            </span>
          </div>

          {/* Kolom Input Edit Pesan */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label
              htmlFor="wa-modal-textarea"
              style={{ fontSize: '12.5px', fontWeight: 600, color: '#374151' }}
            >
              {t.editHint}
            </label>
            <textarea
              id="wa-modal-textarea"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={6}
              style={{
                width: '100%',
                padding: '10px 12px',
                fontSize: '13px',
                lineHeight: 1.45,
                border: '1px solid #D1D5DB',
                borderRadius: '10px',
                background: '#ffffff',
                color: '#1F2937',
                fontFamily: 'inherit',
                resize: 'none',
                boxSizing: 'border-box',
              }}
            />
          </div>
        </div>

        {/* Baris Tombol Aksi Bawah */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            paddingTop: '8px',
            borderTop: '1px solid #F3F4F6',
          }}
        >
          <button
            type="button"
            onClick={handleCopy}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '10px 16px',
              background: copied ? '#ECFDF5' : '#F3F4F6',
              color: copied ? '#059669' : '#374151',
              border: copied ? '1px solid #A7F3D0' : '1px solid #E5E7EB',
              borderRadius: '999px',
              fontSize: '13.5px',
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'all 0.15s ease',
            }}
          >
            {copied ? <Check size={15} /> : <Copy size={15} />}
            <span>{copied ? t.copied : t.copy}</span>
          </button>

          <a
            href={waWebUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '10px 20px',
              background: '#2563EB',
              color: '#ffffff',
              borderRadius: '999px',
              fontSize: '13.5px',
              fontWeight: 600,
              textDecoration: 'none',
              boxShadow: '0 2px 8px rgba(37, 99, 235, 0.25)',
            }}
          >
            <span>{t.openWeb}</span>
            <ExternalLink size={14} />
          </a>
        </div>
      </div>
    </div>
  );
}
