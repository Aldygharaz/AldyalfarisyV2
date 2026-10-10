import { ChevronDown } from 'lucide-react';
import type { SegmentId } from '../../context/SegmentContext';

interface SegmentItem {
  id: SegmentId;
  label: string;
}

interface UsahaPickerProps {
  selectedSegment: SegmentId | null;
  onSelectSegment: (segment: SegmentId | null) => void;
  label: string;
  allLabel: string;
  segments: readonly SegmentItem[];
}

export default function UsahaPicker({
  selectedSegment,
  onSelectSegment,
  label,
  allLabel,
  segments,
}: UsahaPickerProps) {
  return (
    <div className="usaha-picker-container">
      <style>{`
        .usaha-picker-container {
          display: flex;
          flex-direction: column;
          gap: 10px;
          align-items: flex-start;
        }

        .usaha-chips {
          display: flex;
          flex-wrap: nowrap;
          overflow-x: auto;
          scrollbar-width: none;
          gap: 8px;
          justify-content: flex-start;
          max-width: 100%;
          padding: 4px 0;
          -webkit-overflow-scrolling: touch;
          mask-image: linear-gradient(to right, black calc(100% - 24px), transparent 100%);
          -webkit-mask-image: linear-gradient(to right, black calc(100% - 24px), transparent 100%);
        }

        .usaha-chips::-webkit-scrollbar {
          display: none;
        }

        .usaha-chip {
          white-space: nowrap;
          flex-shrink: 0;
          font-size: 14px;
          font-weight: 500;
          padding: 8px 16px;
          border-radius: 999px;
          border: 1px solid var(--malam-garis);
          background: transparent;
          color: #D7E1F5;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .usaha-chip:hover {
          border-color: #4A6399;
          color: #ffffff;
        }

        .usaha-chip.on {
          background: #ffffff;
          color: var(--tinta);
          border-color: #ffffff;
          font-weight: 600;
        }

        .usaha-mobile-select-wrap {
          display: none;
          position: relative;
          width: 100%;
        }

        .usaha-mobile-select {
          width: 100%;
          appearance: none;
          background: var(--malam-2);
          border: 1px solid var(--malam-garis);
          border-radius: 14px;
          padding: 13px 40px 13px 16px;
          color: #ffffff;
          font-family: var(--font-body);
          font-size: 15px;
          font-weight: 500;
          outline: none;
          cursor: pointer;
        }

        .usaha-mobile-chevron {
          position: absolute;
          right: 14px;
          top: 50%;
          transform: translateY(-50%);
          pointer-events: none;
          color: #AFC0DF;
        }

        @media (max-width: 768px) {
          .usaha-picker-container {
            align-items: stretch;
            width: 100%;
          }
          .usaha-chips {
            display: none;
          }
          .usaha-mobile-select-wrap {
            display: block;
          }
        }
      `}</style>

      {/* Desktop Chips */}
      <div className="usaha-chips" aria-label={label}>
        <button
          type="button"
          aria-pressed={selectedSegment === null}
          className={`usaha-chip ${selectedSegment === null ? 'on' : ''}`}
          onClick={() => onSelectSegment(null)}
        >
          {allLabel}
        </button>
        {segments.map((seg) => (
          <button
            key={seg.id}
            type="button"
            aria-pressed={selectedSegment === seg.id}
            className={`usaha-chip ${selectedSegment === seg.id ? 'on' : ''}`}
            onClick={() => onSelectSegment(seg.id)}
          >
            {seg.label}
          </button>
        ))}
      </div>

      {/* Mobile Select */}
      <div className="usaha-mobile-select-wrap">
        <select
          className="usaha-mobile-select"
          value={selectedSegment || ''}
          onChange={(e) => onSelectSegment((e.target.value as SegmentId) || null)}
          aria-label={label}
        >
          <option value="">{allLabel}</option>
          {segments.map((seg) => (
            <option key={seg.id} value={seg.id}>
              {seg.label}
            </option>
          ))}
        </select>
        <ChevronDown className="usaha-mobile-chevron w-4 h-4" />
      </div>
    </div>
  );
}
