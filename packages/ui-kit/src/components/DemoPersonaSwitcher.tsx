'use client';

export type DemoLocale = 'en' | 'ar';
export type DemoPersonaId =
  'PATIENT' | 'TRIAGE_NURSE' | 'PRIMARY_CARE_GP' | 'AUDITOR';

export interface DemoPersona {
  id: DemoPersonaId;
  label: { en: string; ar: string };
  email: string;
  role: 'PATIENT' | 'TRIAGE_NURSE' | 'CLINICIAN' | 'ADMIN';
  appBaseUrl: string;
  path: string;
}

/** Synthetic demo identities only. These links do not authenticate a user. */
export const DEMO_PERSONAS: readonly DemoPersona[] = [
  {
    id: 'PATIENT',
    label: { en: 'Patient', ar: 'Patient' },
    email: 'patient.demo@therapysculpt.in',
    role: 'PATIENT',
    appBaseUrl: 'http://localhost:3000',
    path: '/screeners',
  },
  {
    id: 'TRIAGE_NURSE',
    label: { en: 'Triage Nurse', ar: 'Triage Nurse' },
    email: 'nurse.triage@telemanas.gov.in',
    role: 'TRIAGE_NURSE',
    appBaseUrl: 'http://localhost:3101',
    path: '/triage-board',
  },
  {
    id: 'PRIMARY_CARE_GP',
    label: { en: 'Family GP', ar: 'Family GP' },
    email: 'doctor.gp@ayushman.gov.in',
    role: 'CLINICIAN',
    appBaseUrl: 'http://localhost:3101',
    path: '/comorbidity-brief',
  },
  {
    id: 'AUDITOR',
    label: { en: 'Audit Ledger', ar: 'Audit Ledger' },
    email: 'admin.audit@dpdp.gov.in',
    role: 'ADMIN',
    appBaseUrl: 'http://localhost:3103',
    path: '/audit-ledger',
  },
];

import { getDemoAppUrls } from '../demo-urls.js';
import type { DemoAppUrls } from '../demo-urls.js';

export type { DemoAppUrls } from '../demo-urls.js';

function personaLink(
  persona: DemoPersona,
  locale: DemoLocale,
  appUrls: DemoAppUrls,
): string {
  const base =
    persona.role === 'PATIENT'
      ? appUrls.patient
      : persona.role === 'ADMIN'
        ? appUrls.admin
        : appUrls.clinician;
  return `${base}/${locale}${persona.path}?demo=${persona.id}`;
}

export function DemoJourneyLink({
  locale = 'en',
  patientAppUrl,
}: {
  locale?: DemoLocale;
  patientAppUrl?: string;
}) {
  const base = patientAppUrl || getDemoAppUrls().patient;
  return (
    <a
      href={`${base}/${locale}/demo-journey`}
      style={{
        color: '#6ee7b7',
        background: '#064e3b',
        padding: '7px 10px',
        borderRadius: 6,
        textDecoration: 'none',
        fontSize: 12,
        border: '1px solid #059669',
        fontWeight: 700,
      }}
    >
      Jury Guide
    </a>
  );
}

export function DemoPersonaSwitcher({
  locale = 'en',
  patientAppUrl,
  clinicianAppUrl,
  adminAppUrl,
  backgroundColor,
}: {
  locale?: DemoLocale;
  patientAppUrl?: string;
  clinicianAppUrl?: string;
  adminAppUrl?: string;
  backgroundColor?: string;
}) {
  const appUrls = {
    patient: patientAppUrl || getDemoAppUrls().patient,
    clinician: clinicianAppUrl || getDemoAppUrls().clinician,
    admin: adminAppUrl || getDemoAppUrls().admin,
  };

  return (
    <nav
      dir="ltr"
      aria-label="Evaluator demo personas"
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 40,
        background: `${backgroundColor}`,
        color: '#f8fafc',
        borderBottom: '1px solid #334155',
        padding: '10px 16px',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 12,
          alignItems: 'center',
          justifyContent: 'space-between',
          maxWidth: 1200,
          margin: '0 auto',
        }}
      >
        <strong style={{ fontSize: 13, color: '#fda4af' }}>
          BUILD 2036 · Evaluator Sandbox
        </strong>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          <DemoJourneyLink
            locale={locale}
            patientAppUrl={patientAppUrl}
          />
          {DEMO_PERSONAS.map((persona) => (
            <a
              key={persona.id}
              href={personaLink(persona, locale, appUrls)}
              title={`${persona.email} — synthetic demo data only`}
              style={{
                color: '#e2e8f0',
                background: '#1e293b',
                padding: '7px 10px',
                borderRadius: 6,
                textDecoration: 'none',
                fontSize: 12,
                border: '1px solid #475569',
              }}
            >
              {persona.label[locale]}
            </a>
          ))}
        </div>
      </div>
      <small
        style={{
          display: 'block',
          maxWidth: 1200,
          margin: '6px auto 0',
          color: '#94a3b8',
          fontSize: 11,
        }}
      >
        Synthetic demo data only — navigation does not authenticate users or
        grant clinical-data access.
      </small>
    </nav>
  );
}
