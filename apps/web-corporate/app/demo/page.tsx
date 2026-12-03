import type { Metadata } from 'next';
import { ArrowUpRight, Activity, ClipboardList, ShieldCheck } from 'lucide-react';
import { DemoBookingForm } from '@/components/modules/DemoBookingForm';
import { getPortalHost, portalUrls } from '@/lib/portals';

export const metadata: Metadata = { title: 'Book an Enterprise Demo' };

const portals = [
  { name: 'Patient App', href: portalUrls.patient, description: '30s camera rPPG, Healthspan Index, Calm Mind tools, and FHIR R4 passport.', icon: Activity },
  { name: 'Clinician Portal', href: portalUrls.clinician, description: 'Nurse triage queues and pre-visit comorbidity briefs.', icon: ClipboardList },
  { name: 'Governance Admin', href: portalUrls.admin, description: 'Audit ledger, access controls, and service-level telemetry.', icon: ShieldCheck },
] as const;

export default function DemoPage() {
  return <section className="min-h-[65vh] bg-surface-slate py-14 md:py-16"><div className="mx-auto grid max-w-7xl items-start gap-10 px-4 md:px-page-margin lg:grid-cols-2"><div className="space-y-6"><div className="space-y-3"><p className="text-label-sm font-semibold uppercase text-emerald-text">Live Ecosystem Launcher</p><h1 className="text-headline-lg-mobile md:text-headline-lg">Explore Our Live Subdomain Ecosystem</h1><p className="text-body-lg text-on-surface-muted">Route into patient, clinician, or governance workflows, or book a technical architecture walkthrough.</p></div><div className="space-y-4">{portals.map((portal) => { const Icon = portal.icon; return <a className="flex items-center justify-between gap-4 rounded-lg border border-outline bg-white p-5 transition-colors duration-state-change hover:border-primary" href={portal.href} key={portal.name}><span className="flex items-start gap-4"><span className="rounded-md bg-primary-soft p-3 text-primary"><Icon aria-hidden="true" size={22} /></span><span><span className="font-mono text-mono-md text-primary">{getPortalHost(portal.href)}</span><span className="mt-1 block text-title-lg text-on-surface">{portal.name}</span><span className="mt-1 block text-body-md text-on-surface-muted">{portal.description}</span></span></span><ArrowUpRight aria-hidden="true" className="shrink-0 text-primary" size={20} /></a>; })}</div></div><div className="space-y-6 rounded-lg border border-outline bg-white p-6 md:p-8"><div><h2 className="text-headline-md">Book a Hospital, Clinic, or Practice Walkthrough</h2><p className="mt-2 text-body-md text-on-surface-muted">Request a live technical architecture and clinical workflow session.</p></div><DemoBookingForm /></div></div></section>;
}