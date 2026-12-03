'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { useMemo, useState } from 'react';

interface RoiMetricProps { label: string; value: string; tone?: 'blue' | 'green'; }

function RoiMetric({ label, value, tone = 'blue' }: RoiMetricProps) {
  const reduceMotion = useReducedMotion();
  return <div className="rounded-lg border border-outline bg-white p-5"><p className="text-label-sm text-on-surface-muted">{label}</p><motion.p key={value} initial={reduceMotion ? false : { opacity: 0.55, y: 5 }} animate={{ opacity: 1, y: 0 }} className={`mt-2 text-headline-lg-mobile font-headline tabular-nums ${tone === 'green' ? 'text-emerald-text' : 'text-primary'}`}>{value}</motion.p></div>;
}

export function HospitalRoiCalculator() {
  const [volume, setVolume] = useState(5000);
  const [clinicians, setClinicians] = useState(25);
  const metrics = useMemo(() => ({
    hours: `${Math.round(volume * 0.125).toLocaleString()} hrs`,
    escalations: `${Math.round(volume * 0.0084)} / mo`,
    roi: `${(2.8 + (volume / 5000) * 0.7 + (clinicians / 50) * 0.6).toFixed(1)}x`,
  }), [volume, clinicians]);

  return (
    <div className="grid gap-8 rounded-lg border border-outline bg-surface-slate p-5 md:p-8 lg:grid-cols-5">
      <div className="space-y-7 lg:col-span-2">
        <label className="block space-y-3" htmlFor="patient-volume">
          <span className="flex justify-between gap-3 text-label-lg"><span>Monthly Patient Volume</span><strong className="font-mono text-primary tabular-nums">{volume.toLocaleString()}</strong></span>
          <input id="patient-volume" className="w-full" type="range" min={500} max={50000} step={500} value={volume} onChange={(event) => setVolume(Number(event.currentTarget.value))} />
          <span className="flex justify-between font-mono text-label-sm text-on-surface-subtle"><span>500</span><span>50,000</span></span>
        </label>
        <label className="block space-y-3" htmlFor="clinician-count">
          <span className="flex justify-between gap-3 text-label-lg"><span>Active Clinicians</span><strong className="font-mono text-primary tabular-nums">{clinicians}</strong></span>
          <input id="clinician-count" className="w-full" type="range" min={5} max={200} step={5} value={clinicians} onChange={(event) => setClinicians(Number(event.currentTarget.value))} />
          <span className="flex justify-between font-mono text-label-sm text-on-surface-subtle"><span>5</span><span>200</span></span>
        </label>
        <p className="text-label-sm leading-6 text-on-surface-subtle">Illustrative planning estimates only. Actual operational outcomes vary by workflow and cohort.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-3 lg:col-span-3">
        <RoiMetric label="Clinician Hours Saved / Mo" value={metrics.hours} />
        <RoiMetric label="Prevented Acute Escalations" value={metrics.escalations} tone="green" />
        <RoiMetric label="Net Operational ROI" value={metrics.roi} tone="green" />
      </div>
    </div>
  );
}