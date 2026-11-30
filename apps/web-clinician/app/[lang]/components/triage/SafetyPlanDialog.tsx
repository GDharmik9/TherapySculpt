'use client';

import { createSafetyPlan } from '@therapy-sculpt/clinical-core';

export default function SafetyPlanDialog({ onClose }: { onClose: () => void }) {
  const plan = createSafetyPlan();
  return (
    <div role="dialog" aria-modal="true" aria-labelledby="safety-plan-title" style={{ position: 'fixed', inset: 0, background: 'rgba(15,23,42,.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20, zIndex: 50 }}>
      <section style={{ background: '#fff', padding: 24, borderRadius: 12, maxWidth: 700, maxHeight: '85vh', overflow: 'auto' }}>
        <h2 id="safety-plan-title">Stanley-Brown Safety Plan</h2>
        {plan.steps.map((step) => <article key={step.step} style={{ marginBottom: 12 }}><h3>{step.step}. {step.title.en}</h3><p>{step.prompts.en[0]}</p></article>)}
        <button type="button" onClick={onClose} style={{ padding: 10, border: '1px solid #64748b', borderRadius: 6, background: '#fff', cursor: 'pointer' }}>Close plan</button>
      </section>
    </div>
  );
}
