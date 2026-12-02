'use client';

import { useEffect, useState } from 'react';
import {
  createSafetyPlan,
  type Gate2Result,
} from '@therapy-sculpt/clinical-core';

interface EmergencyLockOverlayProps {
  locale: 'en' | 'ar';
  gate: Gate2Result;
  allowDemoExit?: boolean;
  onExit?: () => void;
}

interface StoredContact {
  name?: string;
  phone?: string;
}

export function EmergencyLockOverlay({
  locale,
  gate,
  allowDemoExit = false,
  onExit,
}: EmergencyLockOverlayProps) {
  const [secondsRemaining, setSecondsRemaining] = useState(15 * 60);
  const [trustedContact, setTrustedContact] = useState<StoredContact | null>(
    null,
  );
  const isArabic = locale === 'ar';

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  useEffect(() => {
    const timer = window.setInterval(
      () => setSecondsRemaining((value) => Math.max(0, value - 1)),
      1000,
    );
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem('therapysculpt.safety-plan.v1') ?? 'null',
      ) as { contacts?: StoredContact[] } | null;
      setTrustedContact(
        saved?.contacts?.find((contact) => contact.phone?.trim()) ?? null,
      );
    } catch {
      setTrustedContact(null);
    }
  }, []);

  const plan = createSafetyPlan();
  const stepSix = plan.steps[5] ?? plan.steps[0];
  const stepSixTitle = stepSix ? stepSix.title[locale] : '';
  const callRoutes = gate.emergencyRoutes.filter(
    (route) => route.phone && route.action === 'CALL',
  );
  const profileRoute = gate.emergencyRoutes.find(
    (route) => route.action === 'OPEN_SAFETY_PLAN',
  );
  const minutes = Math.floor(secondsRemaining / 60)
    .toString()
    .padStart(2, '0');
  const seconds = (secondsRemaining % 60).toString().padStart(2, '0');

  const text = isArabic
    ? {
        tier: 'المستوى 4 — دعم فوري',
        title: 'أنت لست وحدك. الدعم متاح الآن.',
        message:
          'تم اكتشاف إشارة سلامة. أعطِ الأولوية للتواصل مع شخص موثوق أو خدمات الطوارئ المحلية. تم إيقاف التنقل المعتاد في هذا العرض.',
        timer: 'مؤقت عرض توضيحي · لا يوجد إرسال للممرضين',
        routes: 'خيارات الدعم الفوري',
        step: 'ابتعد عن أي شيء قد تستخدمه لإيذاء نفسك، واطلب من شخص تثق به البقاء معك. استخدم أرقام منطقتك المعروضة أعلاه عند وجود خطر فوري.',
        contact: 'فتح رسالة نصية إلى جهة الاتصال الموثوقة',
        noContact:
          'أضف جهة اتصال موثوقة من ملفك الشخصي. لن يرسل هذا العرض رسائل تلقائياً.',
        profile: 'افتح خطة الأمان',
        exit: 'إنهاء حالة العرض التوضيحي',
      }
    : {
        tier: 'TIER 4 — immediate support',
        title: 'You are not alone. Support is available now.',
        message:
          'A safety signal was detected. Prioritize contacting a trusted person or local emergency services. Standard navigation is paused in this view.',
        timer: 'Demo timer · no nurse dispatch is connected',
        routes: 'Immediate support options',
        step: 'Move away from anything you could use to hurt yourself and ask someone you trust to stay with you. If there is immediate danger, use the number for your selected region above.',
        contact: 'Open a text message to your trusted contact',
        noContact:
          'Add a trusted contact in your profile. This demo does not send messages automatically.',
        profile: 'Open my safety plan',
        exit: 'Exit safety demo state',
      };

  return (
    <div
      className="safety-overlay"
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="emergency-title"
    >
      <section className="safety-panel">
        <div className="safety-panel__header">
          <div>
            <span className="safety-panel__tier">{text.tier}</span>
            <h2 id="emergency-title">{text.title}</h2>
          </div>
          <div
            className="safety-panel__timer"
            aria-live="off"
          >
            <span>{text.timer}</span>
            <strong className="tabular-nums">
              {minutes}:{seconds}
            </strong>
          </div>
        </div>
        <p className="safety-panel__message">{text.message}</p>
        <h3>
          {text.routes} · {gate.regionCode}
        </h3>
        <div className="safety-panel__routes">
          {callRoutes.map((route) => (
            <a
              className="safety-panel__call"
              href={`tel:${route.phone}`}
              key={route.id}
            >
              <span>{route.label[locale]}</span>
              <strong className="tabular-nums">{route.phone}</strong>
            </a>
          ))}
        </div>
        {profileRoute && (
          <p className="safety-panel__route-note">
            {profileRoute.label[locale]}
          </p>
        )}
        {trustedContact?.phone ? (
          <a
            className="safety-panel__contact"
            href={`sms:${trustedContact.phone}`}
          >
            {text.contact}
            {trustedContact.name ? ` · ${trustedContact.name}` : ''}
          </a>
        ) : (
          <p className="safety-panel__contact-note">
            {text.noContact} <a href={`/${locale}/profile`}>{text.profile}</a>
          </p>
        )}
        <section className="safety-panel__step">
          <h3>{stepSixTitle}</h3>
          <p>{text.step}</p>
        </section>
        <div className="safety-panel__footer">
          <a href={`/${locale}/profile`}>{text.profile}</a>
          {allowDemoExit && onExit && (
            <button
              className="safety-panel__exit"
              type="button"
              onClick={onExit}
            >
              {text.exit}
            </button>
          )}
        </div>
      </section>
    </div>
  );
}
