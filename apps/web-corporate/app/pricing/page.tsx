import type { Metadata } from 'next';
import Link from 'next/link';
import { HospitalRoiCalculator } from '@/components/modules/HospitalRoiCalculator';
import { Card, SectionHeading } from '@/components/ui/primitives';
import { portalUrls } from '@/lib/portals';

export const metadata: Metadata = { title: 'Pricing & Operational ROI' };

interface PricingTier {
  eyebrow: string;
  name: string;
  price: string;
  cadence: string;
  summary: string;
  features: readonly string[];
  action: string;
  href: string;
  featured?: boolean;
}

const tiers: PricingTier[] = [
  { eyebrow: 'DIRECT PATIENT CORE', name: 'Free Forever', price: '₹0', cadence: '/ mo', summary: 'patient.therapysculpt.tech', features: ['Preventive Healthspan Index', '30s Camera rPPG Vitals', 'Calm Mind Tools & safety support', 'Portable HL7 FHIR R4 export'], action: 'Launch Patient Core', href: portalUrls.patient },
  { eyebrow: 'SOLO PSYCHOLOGIST / CLINIC PRO', name: 'Practice Pro', price: '₹2,499', cadence: '/ mo', summary: 'Up to 150 active patients', features: ['Automated PHQ-9 / GAD-7 intake', 'Longitudinal HRV dashboards', 'Pre-visit comorbidity briefs', 'Clinician portal access'], action: 'Start Clinic Trial', href: '/demo' },
  { eyebrow: 'HOSPITAL ENTERPRISE', name: 'Multi-Specialty System', price: 'Custom', cadence: '/ seat', summary: 'Unlimited triage queues', features: ['15-min nurse SLA routing', 'ABDM / HL7 FHIR R4 integration', 'Multi-tenant isolation', 'Sovereign deployment options'], action: 'Book Enterprise Demo', href: '/demo', featured: true },
  { eyebrow: 'B2C CARE PASS UPGRADE', name: 'Patient-to-Hospital Pass', price: '₹499', cadence: '/ mo', summary: 'Direct specialist bridge', features: ['Priority tele-consultation access', 'Weekly healthspan check-ins', 'Hospital specialist handoff', 'Revocable consent management'], action: 'Explore Care Pass', href: portalUrls.patient },
] as const;

export default function PricingPage() {
  return <>
    <section className="border-b border-outline py-16"><div className="mx-auto max-w-7xl space-y-9 px-4 md:px-page-margin"><SectionHeading eyebrow="Operational ROI & Transparent Pricing" title="Model Your Clinical Capacity & Net Operational ROI." description="Adjust patient volume and active clinician seats to estimate triage hours saved and prevented acute escalations." /><HospitalRoiCalculator /></div></section>
    <section className="bg-surface-slate py-16"><div className="mx-auto max-w-7xl space-y-8 px-4 md:px-page-margin"><h2 className="text-headline-lg-mobile md:text-headline-lg">Transparent B2B &amp; Direct-to-Patient Tiers</h2><div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">{tiers.map((tier) => <Card className={`flex h-full flex-col justify-between gap-6 ${tier.featured ? 'border-2 border-primary' : ''}`} key={tier.name}><div><p className="text-label-sm font-semibold text-primary">{tier.eyebrow}</p><h3 className="mt-3 text-title-lg">{tier.name}</h3><p className="mt-4 text-headline-md tabular-nums">{tier.price} <span className="text-body-md font-normal text-on-surface-muted">{tier.cadence}</span></p><p className="mt-2 text-body-md text-on-surface-muted">{tier.summary}</p><ul className="mt-5 space-y-2 text-body-md text-on-surface-muted">{tier.features.map((feature) => <li key={feature}>✓ {feature}</li>)}</ul></div><Link className={`rounded px-4 py-3 text-center text-label-lg ${tier.featured ? 'bg-primary text-white hover:bg-primary-hover' : 'border border-outline text-on-surface hover:bg-surface-slate'}`} href={tier.href}>{tier.action}</Link></Card>)}</div><p className="max-w-3xl text-label-sm leading-6 text-on-surface-subtle">Pricing and ROI figures are illustrative demo assumptions, not an offer or a guarantee of clinical outcomes. Confirm current plans, regional pricing, clinical evidence, and regulatory suitability with TherapySculpt before use.</p></div></section>
  </>;
}