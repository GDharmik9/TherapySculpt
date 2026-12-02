'use client';

import { useEffect, useRef, useState } from 'react';
import { CameraVitalsService, type CameraVitalsSelection } from './CameraVitalsService';

type ScanState = 'IDLE' | 'SCANNING' | 'COMPLETE';
const SIMULATED_SCAN_DURATION_MS = 30_000;

export default function CameraVitalsModal({
  onClose,
  onSelect,
  locale = 'en',
}: {
  onClose: () => void;
  onSelect: (vitals: CameraVitalsSelection) => void;
  locale?: 'en' | 'ar';
}) {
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
      const percent = Math.min(
        100,
        Math.round(
          ((Date.now() - startedAt) / SIMULATED_SCAN_DURATION_MS) * 100,
        ),
      );
      setProgress(percent);
      if (percent < 100) return;
      if (progressTimer.current) clearInterval(progressTimer.current);
      const reading = new CameraVitalsService().simulateScan();
      if (
        !reading.pulseBPM ||
        !reading.hrvRMSSD ||
        !CameraVitalsService.isSignalQualityAccepted(reading.signalQualityIndex)
      ) {
        setError(
          reading.error ?? 'Signal quality is below 80%. Please try again.',
        );
        setState('IDLE');
        return;
      }
      setResult({
        pulseBPM: reading.pulseBPM,
        hrvRMSSD: reading.hrvRMSSD,
        restingHeartRate: reading.restingHeartRate ?? reading.pulseBPM,
        sleepEfficiency: reading.sleepEfficiency ?? 0,
        signalQuality: reading.signalQualityIndex,
      });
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

  const secondsRemaining = Math.max(
    0,
    Math.ceil((100 - progress) * (SIMULATED_SCAN_DURATION_MS / 100_000)),
  );
  const labels =
    locale === 'ar'
      ? {
          title: 'محاكاة العلامات الحيوية بالكاميرا',
          warning:
            'محاكاة فقط: لا تُلتقط إطارات الكاميرا وهذه ليست قياسات حيوية سريرية.',
          idle: 'محاكاة فقط. لا تُلتقط صور الكاميرا.',
          scanning: 'مسح تجريبي',
          complete: 'اكتملت المحاكاة',
          cancel: 'إلغاء',
          start: 'ابدأ محاكاة لمدة 30 ثانية',
          use: 'استخدم القيم الاصطناعية',
          again: 'أعد المحاكاة',
          result: 'قيم اصطناعية تجريبية',
        }
      : {
          title: 'Camera vitals simulation',
          warning:
            'Simulation only: no camera frames are captured and these are not clinical measurements.',
          idle: 'Simulation only. No camera frames are captured.',
          scanning: 'Simulated scan',
          complete: 'Simulation complete',
          cancel: 'Cancel',
          start: 'Start 30-second simulation',
          use: 'Use synthetic values',
          again: 'Simulate again',
          result: 'Synthetic demo values',
        };
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="vitals-title"
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(15,23,42,0.75)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 50,
        padding: 20,
      }}
    >
      <div
        style={{
          background: '#fff',
          padding: 24,
          borderRadius: 16,
          maxWidth: 480,
          width: '100%',
        }}
      >
        <h2
          id="vitals-title"
          style={{ marginTop: 0 }}
        >
          {labels.title}
        </h2>
        <p
          style={{
            color: '#92400e',
            background: '#fef3c7',
            padding: 12,
            borderRadius: 8,
          }}
        >
          {labels.warning}
        </p>
        <div
          aria-label="Simulated camera viewfinder"
          style={{
            width: 180,
            height: 180,
            margin: '20px auto',
            borderRadius: '50%',
            border: '4px dashed #2563eb',
            background: '#e0f2fe',
            color: '#0f172a',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            padding: 16,
          }}
        >
          {state === 'SCANNING' ? (
            <>
              <strong style={{ fontSize: 32 }}>
                {72 + Math.round(Math.sin(progress / 4) * 2)} BPM
              </strong>
              <span>HRV 44 ms · SQI 92%</span>
            </>
          ) : state === 'COMPLETE' ? (
            <strong>{labels.complete}</strong>
          ) : (
            <span>{labels.idle}</span>
          )}
        </div>
        {state === 'SCANNING' && (
          <>
            <label htmlFor="scan-progress">
              {labels.scanning}: {secondsRemaining}s
            </label>
            <progress
              id="scan-progress"
              max={100}
              value={progress}
              style={{ width: '100%' }}
            />
          </>
        )}
        {error && (
          <p
            role="alert"
            style={{
              color: '#92400e',
              background: '#fef3c7',
              padding: 10,
              borderRadius: 8,
            }}
          >
            {error}
          </p>
        )}
        {result && (
          <p style={{ color: '#166534', fontWeight: 700 }}>
            {labels.result}: HR {result.pulseBPM} BPM · HRV {result.hrvRMSSD} ms
            · sleep efficiency {result.sleepEfficiency}% · SQI{' '}
            {Math.round(result.signalQuality * 100)}%
          </p>
        )}
        <div
          style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 16 }}
        >
          {state === 'IDLE' && (
            <button
              type="button"
              onClick={beginScan}
              style={{
                padding: 12,
                border: 0,
                borderRadius: 8,
                background: '#2563eb',
                color: '#fff',
                cursor: 'pointer',
              }}
            >
              {labels.start}
            </button>
          )}
          {state === 'COMPLETE' && result && (
            <>
              <button
                type="button"
                onClick={() => onSelect(result)}
                style={{
                  padding: 12,
                  border: 0,
                  borderRadius: 8,
                  background: '#10b981',
                  color: '#fff',
                  cursor: 'pointer',
                }}
              >
                {labels.use}
              </button>
              <button
                type="button"
                onClick={beginScan}
                style={{
                  padding: 12,
                  border: '1px solid #64748b',
                  borderRadius: 8,
                  background: '#fff',
                  cursor: 'pointer',
                }}
              >
                {labels.again}
              </button>
            </>
          )}
          <button
            ref={closeButton}
            type="button"
            onClick={onClose}
            style={{
              padding: 12,
              border: '1px solid #64748b',
              borderRadius: 8,
              background: '#fff',
              cursor: 'pointer',
            }}
          >
            {labels.cancel}
          </button>
        </div>
      </div>
    </div>
  );
}

