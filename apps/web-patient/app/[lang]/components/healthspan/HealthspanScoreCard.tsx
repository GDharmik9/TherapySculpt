'use client';

import type { HealthspanResult, NeuroMetabolicRiskTier } from '@therapy-sculpt/clinical-core';

const tierLabels: Record<NeuroMetabolicRiskTier, { en: string; ar: string; color: string }> = {
  OPTIMAL: { en: 'Optimal resilience', ar: 'مرونة مثلى', color: '#047857' },
  MODERATE_DRIFT: { en: 'Mild physiological drift', ar: 'انحراف فسيولوجي خفيف', color: '#b45309' },
  ELEVATED_ALLOSTATIC_LOAD: { en: 'Elevated allostatic load — discuss with a GP', ar: 'عبء جسدي مرتفع — ناقش مع الطبيب', color: '#c2410c' },
  HIGH_CLINICAL_PRIORITY: { en: 'High clinical priority', ar: 'أولوية سريرية عالية', color: '#b91c1c' },
};

export default function HealthspanScoreCard({ result, locale }: { result: HealthspanResult; locale: 'en' | 'ar' }) {
  const tier = tierLabels[result.neuroMetabolicRiskTier];
  const circumference = 2 * Math.PI * 52;
  return (
    <section aria-labelledby="healthspan-score-title" style={{ border: '1px solid #cbd5e1', borderRadius: 16, padding: 20, background: '#fff' }}>
      <h2 id="healthspan-score-title">Preventive Healthspan Index / مؤشر الصحة الوقائي</h2>
      <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 20 }}>
        <svg width="140" height="140" viewBox="0 0 140 140" role="img" aria-label={`Healthspan score ${result.index} out of 100`}>
          <circle cx="70" cy="70" r="52" fill="none" stroke="#e2e8f0" strokeWidth="12" />
          <circle cx="70" cy="70" r="52" fill="none" stroke={tier.color} strokeWidth="12" strokeDasharray={`${circumference * result.index / 100} ${circumference}`} transform="rotate(-90 70 70)" />
          <text x="70" y="76" textAnchor="middle" fontSize="32" fontWeight="700" fill={tier.color}>{result.index}</text>
        </svg>
        <div>
          <strong style={{ color: tier.color }}>{tier[locale]}</strong>
          <p style={{ margin: '8px 0' }}>{locale === 'ar' ? 'اكتمال الإشارة' : 'Signal confidence'}: <strong>{result.signalConfidence}%</strong></p>
          <small>{locale === 'ar' ? 'هذا ليس تشخيصًا طبيًا.' : 'A wellbeing screening aid, not a medical diagnosis.'}</small>
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12, marginTop: 16 }}>
        <article style={{ background: '#eff6ff', padding: 14, borderRadius: 8 }}>
          <h3>{locale === 'ar' ? 'ماذا يعني هذا؟' : 'What this means'}</h3>
          <p>{result.explanation.split('\n\n')[1] ?? result.explanation}</p>
        </article>
        <article style={{ background: '#f8fafc', padding: 14, borderRadius: 8 }}>
          <h3>{locale === 'ar' ? 'ماذا لا يعني؟' : 'What this does NOT mean'}</h3>
          <p>{locale === 'ar' ? 'لا يشخص هذا المؤشر الاكتئاب أو القلق أو أمراض القلب أو التمثيل الغذائي.' : 'This does not diagnose depression, anxiety, cardiovascular disease, diabetes, or any other medical condition.'}</p>
        </article>
      </div>
      {result.missingSignals.length > 0 && <p style={{ color: '#64748b' }}>{locale === 'ar' ? 'إشارات غير متوفرة' : 'Unavailable signals'}: {result.missingSignals.join(', ')}. {locale === 'ar' ? 'لا يتم اختلاق بيانات مستشعرات مفقودة.' : 'Missing wearable history is not imputed; the engine uses its documented neutral fallback.'}</p>}
    </section>
  );
}
