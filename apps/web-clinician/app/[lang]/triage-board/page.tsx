'use client';

import { useState, useEffect } from 'react';

type Tier = 'TIER_1' | 'TIER_2' | 'TIER_3' | 'TIER_4';

interface Patient {
  id: string;
  name: string;
  age: number;
  tier: Tier;
  lastAssessment: string;
  phq9Score: number;
  gad7Score: number;
  escalationTime: number;
}

const mockPatients: Patient[] = [
  { id: 'P001', name: 'Ahmed Al-Mansouri', age: 34, tier: 'TIER_1', lastAssessment: '2024-01-15', phq9Score: 4, gad7Score: 5, escalationTime: 0 },
  { id: 'P002', name: 'Fatima Al-Zaabi', age: 28, tier: 'TIER_2', lastAssessment: '2024-01-12', phq9Score: 10, gad7Score: 11, escalationTime: 0 },
  { id: 'P003', name: 'Khalid Al-Harti', age: 45, tier: 'TIER_3', lastAssessment: '2024-01-10', phq9Score: 16, gad7Score: 14, escalationTime: 0 },
  { id: 'P004', name: 'Maryam Al-Balushi', age: 52, tier: 'TIER_4', lastAssessment: '2024-01-18', phq9Score: 24, gad7Score: 18, escalationTime: Date.now() - 300000 },
  { id: 'P005', name: 'Omar Al-Farsi', age: 31, tier: 'TIER_4', lastAssessment: '2024-01-18', phq9Score: 26, gad7Score: 19, escalationTime: Date.now() - 600000 },
];

function formatCountdown(ms: number): string {
  const elapsed = Date.now() - ms;
  const remaining = Math.max(0, 15 * 60000 - elapsed);
  const minutes = Math.floor(remaining / 60000);
  const seconds = Math.floor((remaining % 60000) / 1000);
  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

function getTierColor(tier: Tier): string {
  switch (tier) {
    case 'TIER_1': return '#10b981';
    case 'TIER_2': return '#f59e0b';
    case 'TIER_3': return '#fbbf24';
    case 'TIER_4': return '#ef4444';
    default: return '#64748b';
  }
}

function getTierLabel(tier: Tier): string {
  switch (tier) {
    case 'TIER_1': return 'Tier 1: Minimal / طفيف جدًا';
    case 'TIER_2': return 'Tier 2: Mild / خفيف';
    case 'TIER_3': return 'Tier 3: Moderate/Severe / متوسط إلى شديد';
    case 'TIER_4': return 'Tier 4: Acute Crisis / حاد';
    default: return tier;
  }
}

export default function TriageBoard() {
  const [elapsed, setElapsed] = useState(() => Date.now());

  useEffect(() => {
    const interval = setInterval(() => {
      setElapsed(Date.now());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const tiers: Tier[] = ['TIER_1', 'TIER_2', 'TIER_3', 'TIER_4'];

  return (
    <main style={{ padding: 24 }}>
      <h1>Triage Board / لوحة الفرز</h1>
      <p style={{ color: '#64748b' }}>Real-time patient queue with SLA monitoring</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24, marginTop: 24 }}>
        {tiers.map(tier => (
          <div key={tier} style={{ background: '#fff', borderRadius: 12, border: `2px solid ${getTierColor(tier)}` }}>
            <div style={{ background: getTierColor(tier), color: '#fff', padding: 16, borderRadius: '12px 12px 0 0' }}>
              <h3 style={{ margin: 0 }}>{getTierLabel(tier)}</h3>
              <p style={{ margin: '4px 0 0', opacity: 0.9 }}>
                {mockPatients.filter(p => p.tier === tier).length} patients
              </p>
            </div>
            <div style={{ padding: 16 }}>
              {mockPatients.filter(p => p.tier === tier).length === 0 ? (
                <p style={{ color: '#94a3b8', textAlign: 'center', padding: 32 }}>No patients</p>
              ) : (
                mockPatients.filter(p => p.tier === tier).map(patient => (
                  <div key={patient.id} style={{ padding: 12, marginBottom: 12, background: '#f8fafc', borderRadius: 8 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <h4 style={{ margin: 0, color: '#1e293b' }}>{patient.name}</h4>
                      <span style={{ fontSize: 12, padding: '2px 8px', background: '#e2e8f0', borderRadius: 4 }}>
                        {patient.id}
                      </span>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 4, marginTop: 8 }}>
                      <div style={{ fontSize: 12, color: '#64748b' }}>
                        <strong>PHQ-9:</strong> {patient.phq9Score}
                      </div>
                      <div style={{ fontSize: 12, color: '#64748b' }}>
                        <strong>GAD-7:</strong> {patient.gad7Score}
                      </div>
                    </div>
                    {tier === 'TIER_4' && (
                      <div style={{ marginTop: 8 }}>
                        <span style={{
                          fontSize: 14,
                          fontWeight: 700,
                          color: elapsed - patient.escalationTime > 900000 ? '#ef4444' : elapsed - patient.escalationTime > 300000 ? '#f59e0b' : '#10b981'
                        }}>
                          SLA: {formatCountdown(patient.escalationTime)}
                        </span>
                      </div>
                    )}
                    <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
                      <button style={{ flex: 1, padding: 6, border: '1px solid #2563eb', borderRadius: 4, background: '#2563eb', color: '#fff', fontSize: 12 }}>
                        Call
                      </button>
                      <button style={{ flex: 1, padding: 6, border: '1px solid #64748b', borderRadius: 4, background: '#fff', color: '#64748b', fontSize: 12 }}>
                        View
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}