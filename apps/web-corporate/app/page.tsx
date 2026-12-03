import Link from 'next/link';
import { ArrowRight, Brain, Building2, HeartPulse, Stethoscope } from 'lucide-react';
import { HeroTelemetryStage } from '@/components/modules/HeroTelemetryStage';
import { Badge, Card } from '@/components/ui/primitives';
import { getPortalHost, portalUrls } from '@/lib/portals';

const audiences = [
  { title: 'Hospitals & Health Systems', text: 'Automated stepped care, nurse triage SLAs, and ABDM/FHIR R4 integration.', label: 'ABDM / FHIR R4', icon: Building2, tint: 'bg-accent-sky text-on-accent-sky', link: '/solutions' },
  { title: 'Outpatient Clinics & Family Doctors', text: 'Pre-visit neuro-metabolic briefs connecting screening and vital trends.', label: 'SOAP Briefs', icon: Stethoscope, tint: 'bg-accent-amber text-on-accent-amber', link: '/solutions' },
  { title: 'Psychologists & Behavioral Therapists', text: 'Structured intake, longitudinal HRV telemetry, and between-session tools.', label: 'HRV + CBT', icon: Brain, tint: 'bg-accent-lavender text-on-accent-lavender', link: '/solutions' },
  { title: 'Direct-to-Patient Hospital Bridge', text: 'Patient-held healthspan summaries with consent-gated hospital sharing.', label: 'Patient Passport', icon: HeartPulse, tint: 'bg-emerald-soft text-emerald-text', link: portalUrls.patient },
] as const;

const metrics = [
  ['5x–10x', 'Triage capacity'], ['<150 ms', 'Gate 2 safety lock'], ['15 min', 'High-risk nurse SLA'],
  ['100%', 'Employer query block · HTTP 403'], ['25-Yr', 'SHA-256 audit trail'],
] as const;

export default function HomePage() {
  return <>
    <section className="border-b border-outline bg-white py-16 md:py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 md:px-page-margin lg:grid-cols-2">
        <div className="space-y-6">
          <Badge>BUILD 2036 · Preventive Neuro-Metabolic &amp; Telemedicine Infrastructure</Badge>
          <h1 className="text-display-lg-mobile font-display text-balance md:text-display-lg">The clinical operating system turning silent stress signals into measurable healthspan.</h1>
          <p className="max-w-prose text-body-lg text-on-surface-muted">Built for multi-specialty hospitals, family physicians, psychologists, and direct-to-patient care. TherapySculpt pairs 30-second smartphone camera rPPG with deterministic clinical scoring to deliver FHIR R4 briefs before the consult begins.</p>
          <div className="flex flex-wrap gap-3 pt-1">
            <Link className="inline-flex min-h-11 items-center gap-2 rounded bg-primary px-5 py-3 text-label-lg text-white hover:bg-primary-hover" href="/demo">Book Hospital / Clinic Demo <ArrowRight aria-hidden="true" size={17} /></Link>
            <a className="inline-flex min-h-11 items-center gap-2 rounded border border-outline bg-white px-5 py-3 text-label-lg text-on-surface hover:bg-surface-slate" href={portalUrls.patient}>Launch Patient App <span className="font-mono text-label-sm text-on-surface-subtle">{getPortalHost(portalUrls.patient)}</span> →</a>
          </div>
        </div>
        <HeroTelemetryStage />
      </div>
    </section>
    <section className="border-b border-outline bg-surface-slate py-16 md:py-20">
      <div className="mx-auto max-w-7xl space-y-9 px-4 md:px-page-margin">
        <div className="max-w-2xl space-y-3"><h2 className="text-headline-lg-mobile md:text-headline-lg">Four Clinical Audiences. One Sovereign Backbone.</h2><p className="text-body-lg text-on-surface-muted">Dedicated, role-isolated experiences connect stakeholders to a deterministic clinical data layer.</p></div>
        <div className="grid gap-5 md:grid-cols-2">{audiences.map((audience) => { const Icon = audience.icon; return <Card className="flex h-full flex-col justify-between gap-5" key={audience.title}><div><div className={`mb-4 flex items-center justify-between rounded-md p-4 ${audience.tint}`}><Icon aria-hidden="true" size={26} /><span className="font-mono text-mono-md">{audience.label}</span></div><h3 className="text-title-md">{audience.title}</h3><p className="mt-2 text-body-md text-on-surface-muted">{audience.text}</p></div><Link className="inline-flex items-center gap-2 text-label-lg text-primary" href={audience.link}>Explore workflow <ArrowRight aria-hidden="true" size={16} /></Link></Card>; })}</div>
      </div>
    </section>
    <section className="bg-white py-10 md:py-12"><div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 md:grid-cols-5 md:px-page-margin">{metrics.map(([value, label], index) => <div className="border-l border-outline pl-4" key={label}><p className={`text-headline-md tabular-nums ${index === 2 ? 'text-emerald-text' : 'text-primary'}`}>{value}</p><p className="mt-1 text-label-lg text-on-surface-muted">{label}</p></div>)}</div></section>
  </>;
}