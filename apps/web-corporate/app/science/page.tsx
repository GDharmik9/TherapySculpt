import type { Metadata } from 'next';
import { ConversionChart, OutcomesChart } from '@/components/modules/ClinicalCharts';
import { Card, SectionHeading } from '@/components/ui/primitives';

export const metadata: Metadata = { title: 'Longevity Science & Clinical Research' };

const pathway = [
  ['STAGE 1 · TRIGGER', 'Chronic Psychological Distress', 'PHQ-9 / GAD-7 elevation', 'bg-accent-lavender text-on-accent-lavender'],
  ['STAGE 2 · NEUROENDOCRINE', 'HPA-Axis & Cortisol Surge', 'Sympathetic hyperarousal', 'bg-accent-amber text-on-accent-amber'],
  ['STAGE 3 · AUTONOMIC', 'Systemic Inflammation & Vagal Drop', 'IL-6 / CRP · rPPG HRV', 'bg-accent-sky text-on-accent-sky'],
  ['STAGE 4 · HEALTHSPAN', 'Glycemic Strain & Aging', 'HbA1c & BP trends', 'bg-emerald-soft text-emerald-text'],
] as const;

const evidence = [
  ['DECIDE-AI', 'Human-Factors Validation', 'Reporting framework for early-stage clinical decision support.'],
  ['Stanley-Brown', 'Structured Safety Planning', 'Safety planning steps integrated into support workflows.'],
  ['HL7 FHIR R4', 'Interoperable Bundles', 'Structured resources designed for health-system exchange.'],
  ['rPPG Validation', 'Camera HRV Research', 'Contactless PPG evaluated against reference measurement methods.'],
] as const;

export default function SciencePage() {
  return <>
    <section className="border-b border-outline py-16"><div className="mx-auto max-w-7xl space-y-8 px-4 md:px-page-margin"><SectionHeading eyebrow="Longevity Science & Clinical Evidence" title="Quantifying How Psychological Distress Relates to Cardiometabolic Health." description="TherapySculpt instruments a proposed pathway from chronic psychological load to glycemic strain, giving care teams an earlier opportunity to assess and intervene." /><div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">{pathway.map(([stage, title, caption, tint], index) => <Card className={`relative ${tint}`} key={stage}><p className="font-mono text-label-sm">{stage}</p><h2 className="mt-4 text-title-lg text-on-surface">{title}</h2><p className="mt-3 font-mono text-label-sm text-on-surface-muted">{caption}</p>{index < 3 && <span aria-hidden="true" className="absolute -right-3 top-1/2 z-10 hidden text-xl text-primary xl:block">→</span>}</Card>)}</div></div></section>
    <section className="border-b border-outline bg-surface-slate py-16"><div className="mx-auto grid max-w-7xl gap-6 px-4 md:px-page-margin lg:grid-cols-2"><Card><div className="flex flex-wrap items-start justify-between gap-3"><div><h2 className="text-title-lg">12-Week Stepped-Care Outcomes</h2><p className="mt-2 text-body-md text-on-surface-muted">Illustrative relative trend; clinical outcomes require validation in the relevant population.</p></div><span className="rounded-full bg-emerald-soft px-3 py-1 text-label-sm text-on-emerald-soft tabular-nums">+18 ms HRV · −46% PHQ-9</span></div><div className="mt-5"><OutcomesChart /></div><p className="font-mono text-label-sm text-on-surface-subtle">Wk 0 → Wk 12 · endpoint change shown in the reference benchmark</p></Card><Card><div className="flex flex-wrap items-start justify-between gap-3"><div><h2 className="text-title-lg">Care Conversion &amp; Triage Latency</h2><p className="mt-2 text-body-md text-on-surface-muted">Reference comparison between standard referral and stepped-care flow.</p></div><span className="rounded-full bg-primary-soft px-3 py-1 text-label-sm text-on-primary-soft tabular-nums">78% conversion · &lt;15m SLA</span></div><div className="mt-5"><ConversionChart /></div><div className="flex flex-wrap gap-4 font-mono text-label-sm text-on-surface-muted"><span>Standard: 14% · 21 days</span><span>Stepped care: 78% · &lt;15 min</span></div></Card></div></section>
    <section className="py-16"><div className="mx-auto max-w-7xl space-y-8 px-4 md:px-page-margin"><SectionHeading title="Clinical & Regulatory Foundations" /><div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">{evidence.map(([label, title, body]) => <Card key={label}><p className="font-mono text-mono-md text-primary">{label}</p><h3 className="mt-3 text-title-md">{title}</h3><p className="mt-2 text-body-md text-on-surface-muted">{body}</p></Card>)}</div></div></section>
  </>;
}