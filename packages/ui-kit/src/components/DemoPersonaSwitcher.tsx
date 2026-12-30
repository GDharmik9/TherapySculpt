'use client';

export type DemoLocale = 'en' | 'ar';
export type DemoPersonaId =
  'PATIENT' | 'TRIAGE_NURSE' | 'PRIMARY_CARE_GP' | 'AUDITOR';

export interface DemoPersona {
  id: DemoPersonaId;
  label: { en: string; ar: string };
  email: string;
  role: 'PATIENT' | 'TRIAGE_NURSE' | 'CLINICIAN' | 'ADMIN';
  path: string;
}

/** Synthetic demo identities only. These links do not authenticate a user. */
export const DEMO_PERSONAS: readonly DemoPersona[] = [
  {
    id: 'PATIENT',
    label: { en: 'Patient', ar: 'Patient' },
    email: 'patient.demo@therapysculpt.in',
    role: 'PATIENT',
    path: '/screeners',
  },
  {
    id: 'TRIAGE_NURSE',
    label: { en: 'Triage Nurse', ar: 'Triage Nurse' },
    email: 'nurse.triage@telemanas.gov.in',
    role: 'TRIAGE_NURSE',
    path: '/triage-board',
  },
  {
    id: 'PRIMARY_CARE_GP',
    label: { en: 'Family GP', ar: 'Family GP' },
    email: 'doctor.gp@ayushman.gov.in',
    role: 'CLINICIAN',
    path: '/comorbidity-brief',
  },
  {
    id: 'AUDITOR',
    label: { en: 'Audit Ledger', ar: 'Audit Ledger' },
    email: 'admin.audit@dpdp.gov.in',
    role: 'ADMIN',
    path: '/audit-ledger',
  },
];

import { getDemoAppUrls } from '../demo-urls.js';
import type { DemoAppUrls } from '../demo-urls.js';

export type { DemoAppUrls } from '../demo-urls.js';

export type DemoApp = 'patient' | 'clinician' | 'admin';

/** Which portal a persona's link points at (used to hide the current site). */
export function personaApp(role: DemoPersona['role']): DemoApp {
  if (role === 'PATIENT') return 'patient';
  if (role === 'ADMIN') return 'admin';
  return 'clinician';
}

function personaLink(
  persona: DemoPersona,
  locale: DemoLocale,
  appUrls: DemoAppUrls,
): string {
  const base = appUrls[personaApp(persona.role)];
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
        padding: '8px 12px',
        minHeight: 'var(--ts-control-height)',
        borderRadius: 'var(--ts-radius-sm)',
        textDecoration: 'none',
        fontSize: 'var(--ts-font-sm)',
        border: '1px solid #059669',
        fontWeight: 700,
        display: 'inline-flex',
        alignItems: 'center',
        gap: 'var(--ts-space-2)',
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
  currentApp,
}: {
  locale?: DemoLocale;
  patientAppUrl?: string;
  clinicianAppUrl?: string;
  adminAppUrl?: string;
  backgroundColor?: string;
  /** Hide the link for the portal the visitor is already on. */
  currentApp?: DemoApp;
}) {
  const appUrls = {
    patient: patientAppUrl || getDemoAppUrls().patient,
    clinician: clinicianAppUrl || getDemoAppUrls().clinician,
    admin: adminAppUrl || getDemoAppUrls().admin,
  };
  const personas = currentApp
    ? DEMO_PERSONAS.filter((persona) => personaApp(persona.role) !== currentApp)
    : DEMO_PERSONAS;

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
        padding: '8px 16px',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
          maxWidth: 1200,
          margin: '0 auto',
          width: '100%',
        }}
      >
        {/* <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            flexWrap: 'wrap',
          }}
        >
          <strong style={{ fontSize: 12, color: '#fda4af' }}>
            BUILD 2036 · Evaluator Sandbox
          </strong>
        </div> */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 'var(--ts-space-2)',
            justifyContent: 'center',
          }}
        >
          <DemoJourneyLink
            locale={locale}
            patientAppUrl={patientAppUrl}
          />
          {personas.map((persona) => (
            <a
              key={persona.id}
              href={personaLink(persona, locale, appUrls)}
              title={`${persona.email} — synthetic demo data only`}
              style={{
                color: '#e2e8f0',
                background: '#1e293b',
                padding: '8px 12px',
                minHeight: 'var(--ts-control-height)',
                borderRadius: 'var(--ts-radius-sm)',
                textDecoration: 'none',
                fontSize: 'var(--ts-font-sm)',
                fontWeight: 600,
                border: '1px solid #475569',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 'var(--ts-space-2)',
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
          fontSize: 'var(--ts-font-2xs)',
          lineHeight: 1.4,
        }}
      >
        Synthetic demo data only — navigation does not authenticate users or
        grant clinical-data access.
      </small>
    </nav>
  );
}
