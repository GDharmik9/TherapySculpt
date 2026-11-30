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

export default function Consent() {
  const [consent, setConsent] = useState<ConsentTier[]>([
    { tier: 'A', title: 'Tier A: Self-Reflection Only / طبقة أ: التأمل الذاتي فقط', description: 'Local baseline tracking for personal insight. No data is shared with clinicians or employers.', isRevoked: false },
    { tier: 'B', title: 'Tier B: Tele-Mental Health / طبقة ب: الصحة العقلية عن بعد', description: 'Shared with licensed clinicians for remote consultations. Never exposed to employers or insurers.', isRevoked: false },
    { tier: 'C', title: 'Tier C: Primary Care HIE / طبقة ج: شبكات المعلومات الصحية الأولية', description: 'FHIR R4 Bundle sync to Malaffi for family GPs. Revocable at any time.', isRevoked: false },
  ]);

  useEffect(() => {
    // Simulate loading from localStorage
    const saved = localStorage.getItem('consent');
    if (saved) {
      try {
        setConsent(JSON.parse(saved));
      } catch {
        // Ignore parse errors
      }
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
      <h1>Consent Management Center / مركز إدارة الموافقة</h1>
      <p style={{ color: '#64748b' }}>
        Control who can access your clinical data. Your privacy is protected by UAE law (Federal Law 2/2019).
      </p>

      {/* Employer Firewall Badge */}
      <div style={{ marginTop: 24, padding: 16, background: '#10b981', borderRadius: 8, color: '#fff' }}>
        <strong>Employer & HR Firewall Active / جدار الحماية لصاحب العمل والموارد البشرية نشط</strong>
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
                {tier.isRevoked ? 'Enable / تفعيل' : 'Revoke / إلغاء'}
              </button>
            </div>
            <p style={{ marginTop: 12, color: '#475569', lineHeight: 1.6 }}>
              {tier.description}
            </p>
            {tier.isRevoked && (
              <p style={{ marginTop: 8, color: '#b91c1c', fontSize: 14 }}>
                <strong>Revoked at / تم الإلغاء في:</strong> {tier.revokedAt}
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
          Copy Consent State / نسخ حالة الموافقة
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
          Revoke All / إلغاء الكل
        </button>
      </div>
    </main>
  );
}