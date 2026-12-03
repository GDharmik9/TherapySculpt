'use client';

import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import { motion, useReducedMotion } from 'framer-motion';
import { Activity, ArrowRight, Building2, ShieldCheck } from 'lucide-react';
import { Fragment } from 'react';

const stages = [
  { title: 'Edge rPPG Capture', metric: 'HRV 54ms · 30s', icon: Activity, tone: 'sky' },
  { title: 'Deterministic Core', metric: 'Healthspan: 82 · 0% LLM Drift', icon: ShieldCheck, tone: 'lavender' },
  { title: 'Hospital GP Brief', metric: 'HL7 FHIR R4 · HbA1c + BP Sync · 15m Nurse SLA', icon: Building2, tone: 'green' },
] as const;

export function HeroTelemetryStage() {
  const reduceMotion = useReducedMotion();
  return (
    <section aria-label="Biometric to hospital FHIR pipeline" className="relative overflow-hidden rounded-lg border border-outline bg-surface-slate p-5 shadow-xl shadow-slate-200/60 md:p-7">
      <div className="mb-6 flex items-center justify-between gap-3 border-b border-outline pb-4">
        <p className="font-mono text-mono-md text-on-surface-muted">[End-to-End Clinical Data Pipeline]</p>
        <span className="inline-flex items-center gap-2 rounded-full bg-emerald-soft px-3 py-1 text-label-sm text-on-emerald-soft"><span className="size-2 animate-pulse rounded-full bg-emerald" />Live Telemetry</span>
      </div>
      <div className="relative grid gap-3 md:grid-cols-[1fr_auto_1fr_auto_1fr] md:items-center">
        {stages.map((stage, index) => {
          const Icon = stage.icon;
          const color = stage.tone === 'sky' ? 'bg-accent-sky text-on-accent-sky' : stage.tone === 'lavender' ? 'bg-accent-lavender text-on-accent-lavender' : 'bg-emerald-soft text-emerald-text';
          return (
            <Fragment key={stage.title}>
            <div className={`relative min-h-44 rounded-md border border-outline bg-white p-4 ${color}`}>
              <div className="flex items-center justify-between"><span className="text-label-lg text-on-surface">{stage.title}</span><Icon aria-hidden="true" size={19} /></div>
              <div className="mt-7 flex h-16 items-center justify-center rounded border border-outline bg-white/80">
                {index === 0 ? <svg aria-hidden="true" className="h-12 w-full px-3" viewBox="0 0 160 48"><path d="M2 25h28l9-15 13 31 12-26 10 10h84" fill="none" stroke="#2563eb" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" /></svg> : <div className="text-center"><div className="font-mono text-label-sm text-on-surface">{index === 1 ? 'PHQ-9 · GAD-7' : 'ABDM Bundle'}</div><div className="mt-1 text-label-sm text-on-surface-muted">{index === 1 ? 'Verified arithmetic' : 'Consent-gated sync'}</div></div>}
              </div>
              <p className="mt-4 font-mono text-mono-md text-on-surface-muted">{stage.metric}</p>
              {index === 1 && <span className="absolute -right-2 -top-2 rounded-full bg-safety-crimson px-2.5 py-1 font-mono text-label-sm text-white tabular-nums">Gate 2 &lt;150ms</span>}
              {!reduceMotion && <motion.span aria-hidden="true" className="absolute bottom-7 left-4 size-2 rounded-full bg-primary" animate={{ x: [0, 100, 0], opacity: [0.2, 1, 0.2] }} transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: index * 0.3 }} />}
            </div>
            {index < stages.length - 1 && <ArrowRight aria-hidden="true" className={`hidden ${index === 0 ? 'text-primary' : 'text-emerald'} md:block`} size={20} />}
            </Fragment>
          );
        })}
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute bottom-2 right-2 size-20 opacity-15">
        <DotLottieReact src="/animations/telemetry-pulse.json" autoplay={!reduceMotion} loop={!reduceMotion} />
      </div>
      <p className="sr-only">Decorative motion is optional; the full pipeline remains visible as a static diagram when motion is reduced or unavailable.</p>
    </section>
  );
}