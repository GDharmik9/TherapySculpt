'use client';

export type DemoLocale = 'en' | 'ar';
export type DemoPersonaId = 'PATIENT' | 'TRIAGE_NURSE' | 'PRIMARY_CARE_GP' | 'AUDITOR';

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
  { id: 'PATIENT', label: { en: 'Patient', ar: 'المريض' }, email: 'patient.demo@therapysculpt.in', role: 'PATIENT', appBaseUrl: 'http://localhost:3000', path: '/screeners' },
  { id: 'TRIAGE_NURSE', label: { en: 'Triage Nurse', ar: 'ممرض الفرز' }, email: 'nurse.triage@telemanas.gov.in', role: 'TRIAGE_NURSE', appBaseUrl: 'http://localhost:3001', path: '/triage-board' },
  { id: 'PRIMARY_CARE_GP', label: { en: 'Family GP', ar: 'طبيب الأسرة' }, email: 'doctor.gp@ayushman.gov.in', role: 'CLINICIAN', appBaseUrl: 'http://localhost:3001', path: '/comorbidity-brief' },
  { id: 'AUDITOR', label: { en: 'Audit Ledger', ar: 'سجل التدقيق' }, email: 'admin.audit@dpdp.gov.in', role: 'ADMIN', appBaseUrl: 'http://localhost:3002', path: '/audit-ledger' },
];

function personaLink(persona: DemoPersona, locale: DemoLocale, crossAppLinks: boolean): string {
  const base = crossAppLinks ? persona.appBaseUrl : '';
  return `${base}/${locale}${persona.path}?demo=${persona.id}`;
}

export function DemoJourneyLink({ locale = 'en', patientAppUrl = 'http://localhost:3000' }: { locale?: DemoLocale; patientAppUrl?: string }) {
  return <a href={`${patientAppUrl}/${locale}/demo-journey`} style={{ color: '#6ee7b7', background: '#064e3b', padding: '7px 10px', borderRadius: 6, textDecoration: 'none', fontSize: 12, border: '1px solid #059669', fontWeight: 700 }}>{locale === 'ar' ? 'دليل لجنة التحكيم' : 'Jury Guide'}</a>;
}

export function DemoPersonaSwitcher({ locale = 'en', crossAppLinks = false, patientAppUrl }: { locale?: DemoLocale; crossAppLinks?: boolean; patientAppUrl?: string }) {
  return (
    <nav dir="ltr" aria-label={locale === 'ar' ? 'التنقل بين الشخصيات التجريبية' : 'Evaluator demo personas'} style={{ position: 'sticky', top: 0, zIndex: 40, background: '#0f172a', color: '#f8fafc', borderBottom: '1px solid #334155', padding: '10px 16px' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center', justifyContent: 'space-between', maxWidth: 1200, margin: '0 auto' }}>
        <strong style={{ fontSize: 13, color: '#fda4af' }}>BUILD 2036 · {locale === 'ar' ? 'بيئة تقييم تجريبية' : 'Evaluator Sandbox'}</strong>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          <DemoJourneyLink locale={locale} patientAppUrl={patientAppUrl} />
          {DEMO_PERSONAS.map((persona) => (
            <a
              key={persona.id}
              href={personaLink(persona, locale, crossAppLinks)}
              title={`${persona.email} — synthetic demo data only`}
              style={{ color: '#e2e8f0', background: '#1e293b', padding: '7px 10px', borderRadius: 6, textDecoration: 'none', fontSize: 12, border: '1px solid #475569' }}
            >
              {persona.label[locale]}
            </a>
          ))}
        </div>
      </div>
      <small style={{ display: 'block', maxWidth: 1200, margin: '6px auto 0', color: '#94a3b8', fontSize: 11 }}>
        {locale === 'ar' ? 'بيانات اصطناعية فقط — لا توجد مصادقة أو بيانات مرضى حقيقية.' : 'Synthetic demo data only — navigation does not authenticate users or grant clinical-data access.'}
      </small>
    </nav>
  );
}
