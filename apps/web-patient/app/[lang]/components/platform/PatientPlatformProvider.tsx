'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { evaluateGate2, type RegionCode } from '@therapy-sculpt/clinical-core';
import { EmergencyLockOverlay } from '../crisis/EmergencyLockOverlay';

interface PatientPlatformContextValue {
  region: RegionCode;
  setRegion: (region: RegionCode) => void;
  openSafetyDemo: () => void;
  closeSafetyDemo: () => void;
}

const PatientPlatformContext = createContext<PatientPlatformContextValue | null>(null);
const REGION_STORAGE_KEY = 'therapysculpt.emergency-region.v1';

export function PatientPlatformProvider({ locale, children }: { locale: 'en' | 'ar'; children: ReactNode }) {
  const [region, setRegionState] = useState<RegionCode>('IN');
  const [safetyDemoOpen, setSafetyDemoOpen] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(REGION_STORAGE_KEY);
      if (saved === 'IN' || saved === 'US' || saved === 'GB' || saved === 'AE') setRegionState(saved);
    } catch {
      // Region selection remains available for this browser session.
    }
  }, []);

  const setRegion = useCallback((nextRegion: RegionCode) => {
    setRegionState(nextRegion);
    try {
      localStorage.setItem(REGION_STORAGE_KEY, nextRegion);
    } catch {
      // Continue with the in-memory selection when storage is unavailable.
    }
  }, []);

  const value = useMemo(() => ({
    region,
    setRegion,
    openSafetyDemo: () => setSafetyDemoOpen(true),
    closeSafetyDemo: () => setSafetyDemoOpen(false),
  }), [region, setRegion]);

  const manualGate = useMemo(() => evaluateGate2({ phq9Question9: 1, regionCode: region }), [region]);

  return (
    <PatientPlatformContext.Provider value={value}>
      {children}
      {safetyDemoOpen && (
        <EmergencyLockOverlay locale={locale} gate={manualGate} allowDemoExit onExit={() => setSafetyDemoOpen(false)} />
      )}
    </PatientPlatformContext.Provider>
  );
}

export function usePatientPlatform(): PatientPlatformContextValue {
  const context = useContext(PatientPlatformContext);
  if (!context) throw new Error('usePatientPlatform must be used within PatientPlatformProvider');
  return context;
}