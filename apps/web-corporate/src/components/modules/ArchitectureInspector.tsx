'use client';

import { useState } from 'react';

const layers = [
  { label: 'LAYER 01 · SUBDOMAIN APPS', name: 'Multi-Subdomain Edge Applications', summary: 'Corporate, patient, clinician, and governance applications use isolated experiences with typed contracts.', detail: 'Four isolated web applications share typed contracts across the corporate site, patient PWA, clinician workflows, and governance ledger.', lines: ['domain: patient.therapysculpt.tech', 'isolation: strict RBAC + JWT tenant_id', 'contract: @therapy-sculpt/clinical-core'] },
  { label: 'LAYER 02 · DETERMINISTIC CLINICAL CORE', name: 'Pure TypeScript Clinical Arithmetic', summary: 'PHQ-9, GAD-7, SCOFF, and the 0–100 Healthspan Index are computed deterministically.', detail: 'Clinical scoring remains pure and deterministic. LLMs are not used to calculate screening scores or risk tiers.', lines: ['engine: pure-ts-deterministic', 'hallucination_rate: 0.00%', 'scales: PHQ-9 · GAD-7 · SCOFF · Healthspan'] },
  { label: 'LAYER 03 · GATE 2 SAFETY ENGINE', name: 'Sub-150ms Dual-Trigger Crisis Lockout', summary: 'High-risk responses are routed into emergency and human-supported escalation workflows.', detail: 'A qualifying safety trigger locks down standard navigation and prioritizes emergency routes and human support.', lines: ['latency_budget: <150ms', 'helpline_route: 112 / Tele-MANAS 14416', 'queue: BullMQ / Redis Priority Tier 4'] },
  { label: 'LAYER 04 · SOVEREIGN PERSISTENCE', name: 'PostgreSQL RLS + HL7 FHIR R4', summary: 'Tenant-isolated records, interoperability bundles, and tamper-evident audit metadata.', detail: 'Row-Level Security isolates tenant records and append-only SHA-256 chained audit metadata supports clinical access traceability.', lines: ['db: PostgreSQL 16 (Strict RLS)', 'interop: HL7 FHIR R4 + ABDM Bundle', 'audit: 25-Yr SHA-256 Hash Chain'] },
] as const;

export function ArchitectureInspector() {
  const [selected, setSelected] = useState(0);
  const layer = layers[selected] ?? layers[0];
  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div aria-label="Architecture layers" className="space-y-3 lg:col-span-7" role="tablist" aria-orientation="vertical">
        {layers.map((item, index) => <button aria-controls="architecture-inspector" aria-selected={selected === index} className={`w-full rounded-lg border bg-surface-navy-elevated p-5 text-left text-white transition-colors duration-state-change ${selected === index ? 'border-primary' : 'border-outline-navy hover:border-primary'}`} id={`architecture-layer-${index}`} key={item.label} onClick={() => setSelected(index)} role="tab" type="button"><span className="font-mono text-mono-md text-emerald">{item.label}</span><span className="mt-2 block text-title-lg">{item.name}</span><span className="mt-1 block text-body-md text-on-navy-muted">{item.summary}</span></button>)}
      </div>
      <aside aria-labelledby={`architecture-layer-${selected}`} className="rounded-lg border border-outline-navy bg-surface-navy-elevated p-6 text-white lg:col-span-5" id="architecture-inspector" role="tabpanel" tabIndex={0}>
        <p className="border-b border-outline-navy pb-3 font-mono text-mono-md text-emerald">INSPECTING: LAYER 0{selected + 1}</p>
        <h2 className="mt-4 text-headline-md">{layer.name}</h2><p className="mt-3 text-body-md leading-7 text-on-navy-muted">{layer.detail}</p>
        <div className="mt-5 space-y-2 rounded-md border border-outline-navy bg-surface-navy p-4 font-mono text-mono-md text-emerald">{layer.lines.map((line) => <p className="break-words" key={line}>{line}</p>)}</div>
      </aside>
    </div>
  );
}