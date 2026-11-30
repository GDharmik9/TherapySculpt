'use client';

import { useEffect, useRef, useState } from 'react';
import type { Bundle } from '@therapy-sculpt/fhir-models';

export default function FhirBundleModal({
  isOpen,
  onClose,
  bundle,
}: {
  isOpen: boolean;
  onClose: () => void;
  bundle: Bundle | null;
}) {
  const [status, setStatus] = useState('');
  const closeButton = useRef<HTMLButtonElement>(null);
  const bundleJson = bundle ? JSON.stringify(bundle, null, 2) : '';

  useEffect(() => {
    if (!isOpen) return;
    closeButton.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  async function copyBundle() {
    try {
      await navigator.clipboard.writeText(bundleJson);
      setStatus('Bundle JSON copied to the clipboard.');
    } catch {
      setStatus('Clipboard access is unavailable. Select the JSON below to copy it manually.');
    }
  }

  function downloadBundle() {
    const url = URL.createObjectURL(new Blob([bundleJson], { type: 'application/fhir+json' }));
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'comorbidity-document-bundle.json';
    anchor.click();
    URL.revokeObjectURL(url);
    setStatus('FHIR R4 document bundle downloaded.');
  }

  return (
    <div role="dialog" aria-modal="true" aria-labelledby="fhir-bundle-title" style={{ position: 'fixed', inset: 0, background: 'rgba(15, 23, 42, 0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 50, padding: 20 }}>
      <div style={{ background: '#fff', padding: 24, borderRadius: 16, maxWidth: 960, width: '100%', maxHeight: '90vh', overflow: 'auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 16, alignItems: 'start' }}>
          <div>
            <h2 id="fhir-bundle-title" style={{ margin: 0 }}>HL7 FHIR R4 Document Bundle</h2>
            <p style={{ color: '#475569' }}>Composition · PHQ-9 · GAD-7 · Healthspan observations · CarePlan · Consent</p>
          </div>
          <button ref={closeButton} type="button" onClick={onClose} aria-label="Close FHIR bundle viewer" style={{ padding: 10, border: '1px solid #cbd5e1', borderRadius: 8, background: '#fff', cursor: 'pointer' }}>Close</button>
        </div>

        <p style={{ padding: 12, borderRadius: 8, background: '#eff6ff', color: '#1e40af' }}>
          Preview generated from the current comorbidity assessment. Identifiers are synthetic demo values; this is not a production ABDM/NRCeS certification or a live HIE connection.
        </p>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 16 }}>
          <button type="button" onClick={copyBundle} style={{ padding: '10px 16px', border: '1px solid #2563eb', borderRadius: 8, background: '#2563eb', color: '#fff', cursor: 'pointer' }}>Copy Bundle JSON</button>
          <button type="button" onClick={downloadBundle} style={{ padding: '10px 16px', border: '1px solid #2563eb', borderRadius: 8, background: '#fff', color: '#2563eb', cursor: 'pointer' }}>Download Bundle</button>
          <button type="button" disabled title="No ABDM connection is configured in this demo" style={{ padding: '10px 16px', border: '1px solid #cbd5e1', borderRadius: 8, background: '#f1f5f9', color: '#64748b', cursor: 'not-allowed' }}>Sign & Dispatch to ABDM (demo only)</button>
        </div>
        {status && <p role="status" style={{ color: '#166534', fontWeight: 600 }}>{status}</p>}
        <pre tabIndex={0} aria-label="FHIR R4 bundle JSON" style={{ padding: 16, borderRadius: 8, background: '#0f172a', color: '#e2e8f0', overflowX: 'auto', fontSize: 12, lineHeight: 1.5 }}>{bundleJson}</pre>
      </div>
    </div>
  );
}

