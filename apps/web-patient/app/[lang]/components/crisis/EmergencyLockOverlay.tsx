'use client';

import { useEffect } from 'react';
import type { Gate2Result } from '@therapy-sculpt/clinical-core';
import { createSafetyPlan } from '@therapy-sculpt/clinical-core';

export function EmergencyLockOverlay({ locale, gate }: { locale: 'en' | 'ar'; gate: Gate2Result }) {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previousOverflow; };
  }, []);

  const isArabic = locale === 'ar';
  const plan = createSafetyPlan();
  const stepSix = plan.steps[5] ?? plan.steps[0];
  const stepSixTitle = stepSix ? stepSix.title[locale] : '';
  const stepSixPrompt = stepSix ? (stepSix.prompts[locale][0] ?? '') : '';

  const primaryRoute = gate.emergencyRoutes.find((r) => r.phone && r.action === 'CALL');
  const secondaryRoutes = gate.emergencyRoutes.filter((r) => r.id !== 'safety-step-6');

  const callLabel = isArabic ? 'اتصل بالطوارئ' : 'Call emergency';
  const verifyLabel = isArabic ? 'تأكد من رقم المنشأة محلياً قبل الاتصال.' : 'Verify the facility number locally before calling.';

  const text = isArabic
    ? { title: 'توقف الأمان الفوري', message: 'تم اكتشاف إشارة تتطلب دعماً بشرياً فورياً. لا تستخدم الدردشة العامة الآن.', sla: 'وضع العرض التجريبي: اتصل بخدمات الطوارئ المحلية عند الخطر. لم يتم إرسال إشعار حقيقي للممرضين.', routes: 'خيارات الدعم الفوري' }
    : { title: 'Immediate safety lock', message: 'A safety signal was detected. Human and emergency support take priority now. General navigation is locked.', sla: 'Demo status: contact local emergency support if in danger. No live nurse dispatch has been sent from this screen.', routes: 'Immediate support options' };

  return <div role="alertdialog" aria-modal="true" aria-labelledby="emergency-title" style={{ position: 'fixed', inset: 0, zIndex: 50, overflowY: 'auto', background: '#fff7ed', color: '#431407', padding: 24 }}>
    <div style={{ maxWidth: 720, margin: '0 auto', border: '3px solid #c2410c', borderRadius: 16, padding: 24, background: '#ffffff' }}>
      <p style={{ fontWeight: 700, color: '#b91c1c' }}>{isArabic ? 'TIER_4 — دعم فوري' : 'TIER_4 — immediate support'}</p>
      <h2 id="emergency-title" style={{ fontSize: 32, margin: '8px 0' }}>{text.title}</h2>
      <p>{text.message}</p>
      <p style={{ fontWeight: 700 }}>{text.sla}</p>
      <h3>{text.routes}</h3>
      <div style={{ display: 'grid', gap: 12 }}>
        {primaryRoute && <a href={`tel:${primaryRoute.phone}`} style={{ display: 'block', padding: 16, borderRadius: 10, background: '#b91c1c', color: 'white', fontWeight: 700, textDecoration: 'none' }}>{callLabel} — {primaryRoute.phone}</a>}
        {secondaryRoutes.map((route) => route.phone
          ? <a key={route.id} href={`tel:${route.phone}`} style={{ display: 'block', padding: 16, borderRadius: 10, background: '#7f1d1d', color: 'white', fontWeight: 700, textDecoration: 'none' }}>{route.label[locale]} — {route.phone}</a>
          : <div key={route.id} style={{ padding: 14, borderRadius: 10, background: '#ffedd5' }}>{route.label[locale]}<small style={{ display: 'block', marginTop: 4 }}>{verifyLabel}</small></div>)}
      </div>
      <section style={{ marginTop: 24, padding: 16, borderRadius: 10, background: '#fef2f2' }}>
        <h3>{stepSixTitle}</h3>
        <p>{stepSixPrompt}</p>
      </section>
    </div>
  </div>;
}
