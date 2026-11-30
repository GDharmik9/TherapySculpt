'use client';

import { useState, useEffect } from 'react';

type Tier = 'A' | 'B' | 'C';

interface ConsentTier {
  tier: Tier;
  title: string;
  description: string;
  isRevoked: boolean;
  revokedAt?: string;
}

const defaultConsent: ConsentTier[] = [
  { tier: 'A', title: 'Tier A: Self-Reflection Only', description: 'Local baseline tracking for personal insight. No data is shared with clinicians or employers.', isRevoked: false },
  { tier: 'B', title: 'Tier B: Tele-Mental Health', description: 'Shared with licensed clinicians for remote consultations. Never exposed to employers or insurers.', isRevoked: false },
  { tier: 'C', title: 'Tier C: Primary Care HIE', description: 'FHIR R4 Bundle sync to Malaffi for family GPs. Revocable at any time.', isRevoked: false },
];

export default function Consent() {
  const [consent, setConsent] = useState<ConsentTier[]>(defaultConsent);

  useEffect(() => {
    // Keep current consent states while replacing legacy bilingual labels.
    try {
      const saved = JSON.parse(localStorage.getItem('consent') ?? 'null') as ConsentTier[] | null;
      if (Array.isArray(saved)) {
        setConsent(defaultConsent.map((defaultTier) => {
          const savedTier = saved.find((tier) => tier.tier === defaultTier.tier);
          return { ...defaultTier, isRevoked: savedTier?.isRevoked ?? false, revokedAt: savedTier?.revokedAt };
        }));
      }
    } catch {
      // Ignore malformed local demo state and retain English defaults.
    }
  }, []);

  const toggleConsent = (tier: Tier) => {
    const updated = consent.map(c => {
      if (c.tier === tier) {
        return { ...c, isRevoked: !c.isRevoked, revokedAt: !c.isRevoked ? new Date().toISOString() : undefined };
      }
      return c;
    });
    setConsent(updated);
    localStorage.setItem('consent', JSON.stringify(updated));
  };

  return (
    <main style={{ maxWidth: 800, margin: '0 auto', padding: 24 }}>
      <h1>Consent Management Center</h1>
      <p style={{ color: '#64748b' }}>
        Control who can access your clinical data. Your privacy is protected by UAE law (Federal Law 2/2019).
      </p>

      {/* Employer Firewall Badge */}
      <div style={{ marginTop: 24, padding: 16, background: '#10b981', borderRadius: 8, color: '#fff' }}>
        <strong>Employer & HR Firewall Active</strong>
        <p style={{ margin: '8px 0 0', opacity: 0.9 }}>
          Your employer or commercial insurer is blocked from individual clinical records by the API role firewall. Demo consent is stored only in this browser.
        </p>
      </div>

      {/* Tier Toggles */}
      <div style={{ marginTop: 32, display: 'grid', gap: 16 }}>
        {consent.map(tier => (
          <div key={tier.tier} style={{
            padding: 20,
            borderRadius: 12,
            border: `2px solid ${tier.isRevoked ? '#ef4444' : '#e2e8f0'}`,
            background: tier.isRevoked ? '#fef2f2' : '#fff'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ margin: 0, color: tier.isRevoked ? '#b91c1c' : '#1e3a8a' }}>
                {tier.title}
              </h3>
              <button
                onClick={() => toggleConsent(tier.tier)}
                style={{
                  padding: '8px 16px',
                  border: `2px solid ${tier.isRevoked ? '#ef4444' : '#2563eb'}`,
                  background: tier.isRevoked ? '#ef4444' : '#2563eb',
                  color: '#fff',
                  borderRadius: 8,
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                {tier.isRevoked ? 'Enable' : 'Revoke'}
              </button>
            </div>
            <p style={{ marginTop: 12, color: '#475569', lineHeight: 1.6 }}>
              {tier.description}
            </p>
            {tier.isRevoked && (
              <p style={{ marginTop: 8, color: '#b91c1c', fontSize: 14 }}>
                <strong>Revoked at:</strong> {tier.revokedAt}
              </p>
            )}
          </div>
        ))}
      </div>

      {/* Action Buttons */}
      <div style={{ marginTop: 32, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        <button
          onClick={() => {
            navigator.clipboard.writeText(JSON.stringify(consent, null, 2));
            alert('Consent state copied to clipboard');
          }}
          style={{
            padding: '12px 24px',
            border: '1px solid #64748b',
            borderRadius: 8,
            background: '#fff',
            color: '#64748b',
            fontWeight: 700,
            cursor: 'pointer'
          }}
        >
          Copy Consent State
        </button>
        <button
          onClick={() => {
            setConsent(consent.map(c => ({ ...c, isRevoked: true, revokedAt: new Date().toISOString() })));
            localStorage.setItem('consent', JSON.stringify(consent.map(c => ({ ...c, isRevoked: true, revokedAt: new Date().toISOString() }))));
          }}
          style={{
            padding: '12px 24px',
            border: '1px solid #ef4444',
            borderRadius: 8,
            background: '#fff',
            color: '#ef4444',
            fontWeight: 700,
            cursor: 'pointer'
          }}
        >
          Revoke All
        </button>
      </div>
    </main>
  );
}