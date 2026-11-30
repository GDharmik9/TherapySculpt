'use client';

import { useEffect, useRef, useState } from 'react';
import { CameraVitalsService, type CameraVitalsSelection } from './CameraVitalsService';

type ScanState = 'IDLE' | 'SCANNING' | 'COMPLETE';

export default function CameraVitalsModal({ onClose, onSelect }: { onClose: () => void; onSelect: (vitals: CameraVitalsSelection) => void }) {
  const [state, setState] = useState<ScanState>('IDLE');
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<CameraVitalsSelection | null>(null);
  const [error, setError] = useState('');
  const progressTimer = useRef<ReturnType<typeof setInterval> | null>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (state !== 'SCANNING') return;
    const startedAt = Date.now();
    progressTimer.current = setInterval(() => {
      const percent = Math.min(100, Math.round(((Date.now() - startedAt) / 15000) * 100));
      setProgress(percent);
      if (percent < 100) return;
      if (progressTimer.current) clearInterval(progressTimer.current);
      const reading = new CameraVitalsService().simulateScan();
      if (!reading.pulseBPM || !reading.hrvRMSSD || !CameraVitalsService.isSignalQualityAccepted(reading.signalQualityIndex)) {
        setError(reading.error ?? 'Signal quality is below 80%. Please try again.');
        setState('IDLE');
        return;
      }
      setResult({ pulseBPM: reading.pulseBPM, hrvRMSSD: reading.hrvRMSSD, signalQuality: reading.signalQualityIndex });
      setState('COMPLETE');
    }, 150);
    return () => {
      if (progressTimer.current) clearInterval(progressTimer.current);
    };
  }, [state]);

  useEffect(() => {
    closeButton.current?.focus();
  }, []);

  function beginScan() {
    setError('');
    setProgress(0);
    setState('SCANNING');
  }

  const secondsRemaining = Math.max(0, Math.ceil((100 - progress) * 0.15));
  return (
    <div role="dialog" aria-modal="true" aria-labelledby="vitals-title" style={{ position: 'fixed', inset: 0, background: 'rgba(15,23,42,0.75)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 50, padding: 20 }}>
      <div style={{ background: '#fff', padding: 24, borderRadius: 16, maxWidth: 480, width: '100%' }}>
        <h2 id="vitals-title" style={{ marginTop: 0 }}>Camera Vitals Demo / عرض القياسات</h2>
        <p style={{ color: '#b45309', background: '#fffbeb', padding: 12, borderRadius: 8 }}>
          Simulation only: no camera frames are captured and these are not clinical rPPG measurements.
        </p>
        <div aria-label="Simulated camera viewfinder" style={{ width: 180, height: 180, margin: '20px auto', borderRadius: '50%', border: '4px dashed #ef4444', background: '#0f172a', color: '#fff', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: 16 }}>
          {state === 'SCANNING' ? <><strong style={{ fontSize: 32 }}>{72 + Math.round(Math.sin(progress / 4) * 2)} BPM</strong><span>HRV 44 ms · SQI 92%</span></> : state === 'COMPLETE' ? <strong>Scan complete</strong> : <span>Position your face or finger for a future real-device integration.</span>}
        </div>
        {state === 'SCANNING' && <><label htmlFor="scan-progress">Simulated scan: {secondsRemaining}s remaining</label><progress id="scan-progress" max={100} value={progress} style={{ width: '100%' }} /></>}
        {error && <p role="alert" style={{ color: '#b91c1c' }}>{error}</p>}
        {result && <p style={{ color: '#166534', fontWeight: 700 }}>Pulse {result.pulseBPM} BPM · HRV {result.hrvRMSSD} ms · SQI {Math.round(result.signalQuality * 100)}%</p>}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 16 }}>
          {state === 'IDLE' && <button type="button" onClick={beginScan} style={{ padding: 12, border: 0, borderRadius: 8, background: '#dc2626', color: '#fff', cursor: 'pointer' }}>Start 15-second simulated scan</button>}
          {state === 'COMPLETE' && result && <><button type="button" onClick={() => onSelect(result)} style={{ padding: 12, border: 0, borderRadius: 8, background: '#059669', color: '#fff', cursor: 'pointer' }}>Use simulated reading</button><button type="button" onClick={beginScan} style={{ padding: 12, border: '1px solid #64748b', borderRadius: 8, background: '#fff', cursor: 'pointer' }}>Scan again</button></>}
          <button ref={closeButton} type="button" onClick={onClose} style={{ padding: 12, border: '1px solid #64748b', borderRadius: 8, background: '#fff', cursor: 'pointer' }}>Cancel</button>
        </div>
      </div>
    </div>
  );
}

