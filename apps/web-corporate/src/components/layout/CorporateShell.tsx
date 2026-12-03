import Link from 'next/link';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import type { ReactNode } from 'react';
import { getPortalHost, portalUrls, siteLinks } from '@/lib/portals';

export interface CorporateShellProps {
  children: ReactNode;
}

const compliance = [
  'DECIDE-AI',
  'HL7 FHIR R4',
  'ABDM Ready',
  'DPDP Act 2023',
  'HIPAA',
];
const footerPortals = [
  { label: 'patient', href: portalUrls.patient },
  { label: 'clinician', href: portalUrls.clinician },
  { label: 'admin', href: portalUrls.admin },
];

function PortalMenu() {
  const portals = [
    { href: portalUrls.patient, label: 'Patient Portal' },
    { href: portalUrls.clinician, label: 'Clinician Portal' },
    { href: portalUrls.admin, label: 'Governance Admin' },
  ];

  return (
    <details className="portal-menu relative">
      <summary className="inline-flex min-h-10 cursor-pointer list-none items-center gap-2 rounded border border-outline bg-white px-4 py-2 text-label-lg transition-colors duration-state-change hover:bg-surface-slate">
        Portal Login{' '}
        <ChevronDown
          aria-hidden="true"
          size={16}
        />
      </summary>
      <div className="absolute right-0 z-50 mt-2 w-72 rounded-md border border-outline bg-white p-2 shadow-xl">
        {portals.map((portal) => (
          <a
            className="flex items-center justify-between gap-2 rounded px-3 py-2.5 hover:bg-surface-slate"
            href={portal.href}
            key={portal.label}
          >
            <span className="flex min-w-0 flex-col">
              <span className="text-label-lg text-on-surface">
                {portal.label}
              </span>
              <span className="truncate font-mono text-mono-md text-on-surface-subtle">
                {getPortalHost(portal.href)}
              </span>
            </span>
            <ArrowUpRight
              aria-hidden="true"
              className="shrink-0 text-primary"
              size={18}
            />
          </a>
        ))}
      </div>
    </details>
  );
}

function CorporateHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-outline bg-white/95 backdrop-blur">
      <div className="mx-auto flex min-h-20 max-w-7xl flex-wrap items-center justify-between gap-3 px-4 md:px-page-margin">
        <Link
          className="flex shrink-0 items-center gap-3"
          href="/"
          aria-label="TherapySculpt corporate home"
        >
          <span className="grid size-9 place-items-center rounded bg-primary text-title-md text-white">
            TS
          </span>
          <span className="flex flex-col">
            <span className="text-title-md text-on-surface">TherapySculpt</span>
            <span className="font-mono text-mono-md text-on-surface-subtle">
              Shape your life
            </span>
          </span>
        </Link>
        <nav
          aria-label="Corporate navigation"
          className="order-3 flex w-full items-center gap-1 overflow-x-auto pb-2 lg:order-2 lg:w-auto lg:pb-0"
        >
          {siteLinks.map((item) => (
            <Link
              className="shrink-0 rounded px-3 py-2 text-label-lg text-on-surface-muted transition-colors duration-state-change hover:bg-primary-soft hover:text-primary"
              href={item.href}
              key={item.href}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="order-2 flex shrink-0 items-center gap-2 lg:order-3">
          <PortalMenu />
          <Link
            className="inline-flex min-h-10 items-center justify-center rounded bg-primary px-4 py-2 text-label-lg text-white transition-colors duration-state-change hover:bg-primary-hover"
            href="/demo"
          >
            Book Enterprise Demo
          </Link>
        </div>
      </div>
    </header>
  );
}

function CorporateFooter() {
  return (
    <footer className="border-t border-outline-navy bg-surface-navy py-14 text-white">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 md:grid-cols-2 md:px-page-margin xl:grid-cols-4">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <span className="grid size-9 place-items-center rounded bg-primary text-title-md">
              TS
            </span>
            <strong className="text-title-lg">TherapySculpt</strong>
          </div>
          <p className="text-body-md text-on-navy-muted">
            Preventive neuro-metabolic and telemedicine infrastructure for
            hospitals, clinics, and patients.
          </p>
        </div>
        <div className="space-y-2">
          <h2 className="text-label-sm text-on-navy-muted">
            Subdomain Ecosystem
          </h2>
          {footerPortals.map((portal) => (
            <a
              className="block break-all font-mono text-mono-md text-white hover:text-emerald"
              href={portal.href}
              key={portal.label}
            >
              {getPortalHost(portal.href)}
            </a>
          ))}
        </div>
        <div className="space-y-2">
          <h2 className="text-label-sm text-on-navy-muted">
            Compliance &amp; Standards
          </h2>
          <div className="flex flex-wrap gap-2">
            {compliance.map((item) => (
              <span
                className="rounded border border-outline-navy bg-surface-navy-elevated px-2.5 py-1 font-mono text-mono-md text-on-navy-muted"
                key={item}
              >
                {item}
              </span>
            ))}
          </div>
        </div>
        <div className="space-y-2">
          <h2 className="text-label-sm text-on-navy-muted">
            24/7 Crisis Helplines
          </h2>
          <p className="text-body-md tabular-nums">
            Emergency: <a href="tel:112">112</a> (India) ·{' '}
            <a href="tel:988">988</a> (US)
          </p>
          <p className="text-body-md text-on-navy-muted tabular-nums">
            Tele-MANAS: <a href="tel:14416">14416</a> / 1800-891-4416
          </p>
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-7xl border-t border-outline-navy px-4 pt-5 text-label-sm text-on-navy-muted md:px-page-margin">
        Screening tools support care and do not provide a diagnosis. Seek local
        emergency services when immediate help is needed.
      </div>
    </footer>
  );
}

export function CorporateShell({ children }: CorporateShellProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <CorporateHeader />
      <main className="flex-1">{children}</main>
      <CorporateFooter />
    </div>
  );
}
