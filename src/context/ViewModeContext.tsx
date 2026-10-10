import { createContext, useContext, useState, type ReactNode } from 'react';
import { track } from '../lib/analytics';

export type ViewMode = 'pemilik' | 'teknis';

interface ViewModeContextType {
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
}

const ViewModeContext = createContext<ViewModeContextType | undefined>(undefined);

export function ViewModeProvider({ children }: { children: ReactNode }) {
  const [viewMode, setViewModeState] = useState<ViewMode>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('lihat') === 'teknis') {
        return 'teknis';
      }
    }
    return 'pemilik';
  });

  const setViewMode = (mode: ViewMode) => {
    setViewModeState(mode);
    track('view_as_change', { mode });
  };

  return (
    <ViewModeContext.Provider value={{ viewMode, setViewMode }}>
      {children}
    </ViewModeContext.Provider>
  );
}

export function useViewMode() {
  const context = useContext(ViewModeContext);
  if (!context) {
    throw new Error('useViewMode must be used within a ViewModeProvider');
  }
  return context;
}
