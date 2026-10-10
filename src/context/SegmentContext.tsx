import React, { createContext, useContext, useState } from 'react';

export type SegmentId = 'toko' | 'fnb' | 'klinik' | 'distributor' | 'sekolah' | 'online';

interface SegmentContextType {
  segment: SegmentId | null;
  setSegment: (segment: SegmentId | null) => void;
  targetProjectId: string | null;
  setTargetProjectId: (id: string | null) => void;
}

const SegmentContext = createContext<SegmentContextType | null>(null);

export function SegmentProvider({ children }: { children: React.ReactNode }) {
  const [segment, setSegment] = useState<SegmentId | null>(null);
  const [targetProjectId, setTargetProjectId] = useState<string | null>(null);

  return (
    <SegmentContext.Provider value={{ segment, setSegment, targetProjectId, setTargetProjectId }}>
      {children}
    </SegmentContext.Provider>
  );
}

export function useSegment() {
  const context = useContext(SegmentContext);
  if (!context) {
    throw new Error('useSegment must be used within SegmentProvider');
  }
  return context;
}
