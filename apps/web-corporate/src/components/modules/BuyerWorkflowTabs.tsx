'use client';

import { useState } from 'react';
import { Badge, Card } from '@/components/ui/primitives';

const workflows = [
  { title: 'Hospitals & Health Systems', domain: 'clinician.therapysculpt.tech', heading: 'Hospital & Health System Infrastructure', description: 'Multi-tenant RLS isolation, automated stepped-care triage, and nurse escalation queues coordinated across campuses.', points: ['Tenant-scoped clinical partitions', 'Pre-visit SOAP / FHIR R4 briefs', '15-minute nurse triage SLA', 'Cohort-level cardiometabolic monitoring'] },
  { title: 'Clinics & Family Doctors', domain: 'clinician.therapysculpt.tech', heading: 'Outpatient Clinics & Family Physicians', description: 'A focused neuro-metabolic brief before each visit, correlating validated screeners and HRV with HbA1c and blood pressure trends.', points: ['One-page pre-visit summary', 'PHQ-9 / GAD-7 context', 'Longitudinal vitals snapshot', 'Consent-based FHIR R4 handoff'] },
  { title: 'Psychologists & Therapists', domain: 'clinician.therapysculpt.tech', heading: 'Psychologists & Behavioral Therapists', description: 'Reduce manual intake while supporting structured follow-up, HRV recovery curves, and between-session CBT adherence.', points: ['Automated validated-screening arithmetic', 'Progress tracking between sessions', 'Safety plan workflow support', 'Clinician-controlled care notes'] },
  { title: 'Direct Patient-to-Hospital Product', domain: 'patient.therapysculpt.tech', heading: 'Direct Patient-to-Hospital Bridge', description: 'Patients can record check-ins at home, then share a portable clinical summary through revocable, granular consent.', points: ['30-second camera rPPG capture', 'PHQ-9 / GAD-7 check-ins', 'Portable healthspan passport', 'One-click, consent-gated sharing'] },
] as const;

const pipeline = [
  ['STEP 1', 'Edge Capture', 'Smartphone camera rPPG, screeners, and biometric sync.'],
  ['STEP 2', 'Deterministic Scoring', 'Pure TypeScript scoring for screeners and Healthspan Index.'],
  ['STEP 3', 'Clinical Brief', 'Correlates signals with HbA1c, blood pressure, and autonomic tone.'],
  ['STEP 4', 'FHIR R4 Handoff', 'Validated bundles for hospital and GP workflows.'],
] as const;

export function BuyerWorkflowTabs() {
  const [active, setActive] = useState(0);
  const workflow = workflows[active] ?? workflows[0];
  return (
    <div className="space-y-7">
      <div aria-label="Buyer persona workflows" className="flex gap-2 overflow-x-auto rounded-md border border-outline bg-surface-slate p-2" role="tablist">
        {workflows.map((item, index) => <button aria-controls="buyer-workflow-panel" aria-selected={active === index} className={`shrink-0 rounded px-4 py-2.5 text-label-lg transition-colors duration-state-change ${active === index ? 'bg-primary text-white' : 'text-on-surface-muted hover:bg-white'}`} id={`buyer-tab-${index}`} key={item.title} onClick={() => setActive(index)} role="tab" type="button">{item.title}</button>)}
      </div>
      <div aria-labelledby={`buyer-tab-${active}`} className="grid gap-6 lg:grid-cols-12" id="buyer-workflow-panel" role="tabpanel" tabIndex={0}>
        <Card className="space-y-5 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3"><h2 className="text-headline-md">{workflow.heading}</h2><Badge>{workflow.domain}</Badge></div>
          <p className="text-body-md leading-7 text-on-surface-muted">{workflow.description}</p>
          <div className="grid gap-3 sm:grid-cols-2">{workflow.points.map((point) => <div className="rounded-md border border-outline bg-surface-slate p-4 text-label-lg" key={point}>{point}</div>)}</div>
        </Card>
        <Card className="space-y-4 bg-surface-slate lg:col-span-5">
          <div><p className="text-label-sm font-semibold text-emerald-text">LIVE WORKFLOW PREVIEW</p><h3 className="mt-1 text-title-lg">Stepped-Care Triage Queue</h3></div>
          <div className="space-y-3 rounded-md border border-outline bg-white p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-outline pb-3"><span className="font-mono text-label-sm">Tier 4 · Urgent escalation</span><Badge tone="crimson">Gate 2 &lt;150ms</Badge></div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-outline pb-3"><span className="font-mono text-label-sm">Tier 3 · Nurse SLA queue</span><span className="font-mono text-label-sm text-primary tabular-nums">12m 40s remaining</span></div>
            <div className="flex flex-wrap items-center justify-between gap-2"><span className="font-mono text-label-sm">Tier 1–2 · GP brief</span><span className="font-mono text-label-sm text-emerald-text">FHIR R4 Ready</span></div>
          </div>
          <a className="inline-flex items-center gap-2 text-label-lg text-primary hover:text-primary-hover" href="/demo">Request a workflow walkthrough <span aria-hidden="true">→</span></a>
        </Card>
      </div>
      <div className="grid gap-5 rounded-lg border border-outline bg-surface-slate p-5 md:grid-cols-2">
        <Card className="flex items-start gap-4 bg-accent-sky"><div className="size-10 shrink-0 rounded-md bg-white" /><div><p className="text-title-md">1. At-Home Camera rPPG</p><p className="mt-2 text-body-md text-on-surface-muted">Patients record resting HRV and screening check-ins without wearable hardware.</p></div></Card>
        <Card className="flex items-start gap-4 bg-emerald-soft"><div className="size-10 shrink-0 rounded-md bg-white" /><div><p className="text-title-md">2. 1-Click Hospital Handoff</p><p className="mt-2 text-body-md text-on-surface-muted">A consent-gated HL7 FHIR R4 summary is shared with the selected care team.</p></div></Card>
      </div>
      <section className="space-y-5"><h2 className="text-headline-lg-mobile md:text-headline-lg">4-Step Deterministic Clinical Pipeline</h2><div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{pipeline.map(([step, title, description]) => <Card className="bg-surface-slate" key={step}><p className="font-mono text-mono-md text-primary">{step}</p><h3 className="mt-3 text-title-md">{title}</h3><p className="mt-2 text-body-md text-on-surface-muted">{description}</p></Card>)}</div></section>
    </div>
  );
}