import type { Metadata } from 'next';
import { ArchitectureInspector } from '@/components/modules/ArchitectureInspector';
import { Card } from '@/components/ui/primitives';

export const metadata: Metadata = { title: 'Architecture & Privacy Fortress' };

const guarantees = [
  { label: 'HTTP 403', title: 'Employer & Insurer Firewall', text: 'Hard RBAC and PostgreSQL Row-Level Security block individual clinical-data queries from employers and insurers.', sample: 'GET /v1/cohort/individual → 403 Forbidden' },
  { label: 'DPDP Act 2023 & HIPAA', title: 'Granular Revocable Consent', text: 'Patients control separate consent tiers for clinical triage, GP briefs, and anonymized research with revocation.', sample: 'Tier A: Active · Tier B: Active · Tier C: Revoked' },
  { label: '25-Year Ledger', title: 'Cryptographic Audit Trail', text: 'Clinical access, consent changes, safety escalations, and exports can be recorded in an append-only hash chain.', sample: 'sha256:9f84c2...e71a · Chain Verified' },
] as const;

export default function ArchitecturePage() {
  return <>
    <section className="border-b border-outline-navy bg-surface-navy py-16 text-white md:py-20"><div className="mx-auto max-w-7xl space-y-10 px-4 md:px-page-margin"><div className="max-w-3xl space-y-3"><p className="text-label-sm font-semibold uppercase tracking-wide text-emerald">Sovereign Clinical Architecture &amp; Deterministic Scoring</p><h1 className="text-display-lg-mobile font-display md:text-display-lg">Deterministic Clinical Scoring. Cryptographic Privacy Fortress.</h1><p className="text-body-lg text-on-navy-muted">LLMs never calculate screening scores or risk tiers. Clinical arithmetic runs in auditable TypeScript, with data access constrained by tenant isolation and consent.</p></div><ArchitectureInspector /></div></section>
    <section className="bg-surface-slate py-16"><div className="mx-auto max-w-7xl space-y-8 px-4 md:px-page-margin"><div className="max-w-2xl space-y-2"><p className="text-label-sm font-semibold uppercase text-primary">Privacy Fortress</p><h2 className="text-headline-lg-mobile md:text-headline-lg">Three Non-Negotiable Security Guarantees.</h2></div><div className="grid gap-5 lg:grid-cols-3">{guarantees.map((item) => <Card className="flex flex-col justify-between gap-5" key={item.label}><div><span className="inline-flex rounded bg-surface-navy px-3 py-1 font-mono text-mono-md text-white">{item.label}</span><h3 className="mt-4 text-title-lg">{item.title}</h3><p className="mt-2 text-body-md leading-7 text-on-surface-muted">{item.text}</p></div><p className="break-words rounded border border-outline bg-surface-slate p-3 font-mono text-mono-md text-on-surface-muted">{item.sample}</p></Card>)}</div></div></section>
  </>;
}