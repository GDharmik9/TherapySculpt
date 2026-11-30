import type { ReactNode } from 'react';
import { getCorporateUrl, getDemoAppUrls } from '../demo-urls.js';
import { DemoLocale, DemoPersonaSwitcher } from './DemoPersonaSwitcher';

export type AppKind = 'patient' | 'clinician' | 'admin';

export const appCopy: Record<
  AppKind,
  { name: string; description: string; home: string; color: string }
> = {
  patient: {
    name: 'Patient App',
    description: 'Wellbeing, resilience & safety',
    home: '/en',
    color: '#1d4ed8',
  },
  clinician: {
    name: 'Clinician Workstation',
    description: 'Triage, comorbidity & clinical handoff',
    home: '/en',
    color: '#0f766e',
  },
  admin: {
    name: 'Governance Admin',
    description: 'Audit, privacy & health equity',
    home: '/en',
    color: '#7c3aed',
  },
};

export function AppHeader({
  app,
  corporateUrl,
  actions,
  locale,
  patientAppUrl,
  clinicianAppUrl,
  adminAppUrl,
}: {
  app: AppKind;
  corporateUrl?: string;
  actions?: ReactNode;
  locale: DemoLocale;
  patientAppUrl?: string;
  clinicianAppUrl?: string;
  adminAppUrl?: string;
}) {
  const copy = appCopy[app];
  const corporateLink = corporateUrl || getCorporateUrl(locale);
  const appUrls = getDemoAppUrls();

  return (
    <header
      className={`app-header app-header-${app}`}
      style={{ background: copy.color }}
    >
      <a
        href={copy.home}
        className="app-brand"
        aria-label={`${copy.name} home`}
      >
        <span className="app-brand-mark">TS</span>
        <span>
          <strong>{copy.name}</strong>
          <small>{copy.description}</small>
        </span>
      </a>

      <DemoPersonaSwitcher
        locale={locale}
        patientAppUrl={patientAppUrl || appUrls.patient}
        clinicianAppUrl={clinicianAppUrl || appUrls.clinician}
        adminAppUrl={adminAppUrl || appUrls.admin}
        backgroundColor={copy.color}
      />
      <div className="app-header-actions">
        {actions}
        <a
          href={corporateLink}
          className="app-corporate-link"
        >
          Corporate Website
        </a>
      </div>
    </header>
  );
}
