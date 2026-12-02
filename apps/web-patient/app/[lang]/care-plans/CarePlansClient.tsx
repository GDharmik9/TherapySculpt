'use client';

import { useMemo, useState } from 'react';
import styles from '../patient-views.module.css';

type Locale = 'en' | 'ar';
type Category = 'all' | 'digital' | 'clinical' | 'hardware';

const copy = {
  en: {
    title: 'Products, Services & Care Plans',
    subtitle: 'Explore the patient platform catalog and the boundaries of this demonstration.',
    filters: { all: 'All offerings', digital: 'Digital programs', clinical: 'Clinical consultations', hardware: 'Connected devices & kits' },
    cards: [
      { category: 'digital' as const, title: 'Calm Mind & Preventive Check-In', price: '₹0 / month', badge: 'Demo tools', description: 'Screening, Calm Mind exercises, a local healthspan preview, and regional safety information.', action: 'Open patient tools', route: '/screeners' },
      { category: 'digital' as const, title: 'Guided CBT & Longevity Coaching Plan', price: '₹499 / month*', badge: 'Illustrative pricing', description: 'A mock four-week learning pathway for sleep routines, stress reflection, and small daily habits.', action: 'Preview programs', route: '/calm-mind' },
      { category: 'clinical' as const, title: 'Licensed Tele-Consultation & GP Sync', price: '₹999 / session*', badge: 'Not bookable in demo', description: 'A concept for clinician discussion and consent-gated FHIR handoff. No consultation or live GP sync is available here.', action: 'Preview FHIR workflow', route: '/dashboard' },
      { category: 'hardware' as const, title: 'Connected Biometric Bundle & Sleep Kit', price: 'Not for sale', badge: 'Concept only', description: 'A design concept for future device connections. No hardware is sold, paired, or measured by this demo.', action: 'Review demo vitals', route: '/screeners' },
    ],
    priceNote: '*All listed prices are illustrative mockup content, not an offer. This demo does not accept payment or book clinical services.',
    fhirTitle: 'FHIR R4 handoff preview',
    fhirText: 'A consent-gated synthetic export can be prepared from the Healthspan Dashboard. This preview does not contact a provider or health information exchange.',
    resources: ['Composition · summary', 'QuestionnaireResponse · screening totals', 'Observation · optional demo measures', 'Consent · Tier C purpose'],
    close: 'Close preview',
  },
  ar: {
    title: 'المنتجات والخدمات وخطط الرعاية',
    subtitle: 'استكشف كتالوج منصة المريض وحدود هذا العرض التوضيحي.',
    filters: { all: 'كل العروض', digital: 'البرامج الرقمية', clinical: 'الاستشارات السريرية', hardware: 'الأجهزة والحزم المتصلة' },
    cards: [
      { category: 'digital' as const, title: 'الهدوء الذهني وفحص العافية', price: '₹0 / شهرياً', badge: 'أدوات العرض', description: 'الفحص وتمارين الهدوء ومعاينة الصحة محلياً ومعلومات السلامة الإقليمية.', action: 'افتح أدوات المريض', route: '/screeners' },
      { category: 'digital' as const, title: 'خطة CBT والإرشاد الصحي', price: '₹499 / شهرياً*', badge: 'سعر توضيحي', description: 'مسار تعليمي تجريبي لأربعة أسابيع لروتين النوم والتأمل في الضغط والعادات اليومية.', action: 'معاينة البرامج', route: '/calm-mind' },
      { category: 'clinical' as const, title: 'استشارة مرخصة ومزامنة طبيب الأسرة', price: '₹999 / جلسة*', badge: 'الحجز غير متاح', description: 'تصور لمناقشة المختص وتبادل FHIR بموافقة. لا تتوفر استشارة أو مزامنة حية هنا.', action: 'معاينة سير FHIR', route: '/dashboard' },
      { category: 'hardware' as const, title: 'حزمة القياسات الحيوية والنوم', price: 'غير متاح للبيع', badge: 'تصور فقط', description: 'تصور لاتصال الأجهزة مستقبلاً. لا تُباع الأجهزة أو تُقرن أو تُقاس عبر هذا العرض.', action: 'راجع القياسات التجريبية', route: '/screeners' },
    ],
    priceNote: '*الأسعار محتوى توضيحي من النموذج وليست عرضاً. لا يقبل هذا العرض المدفوعات ولا يحجز خدمات سريرية.',
    fhirTitle: 'معاينة تسليم FHIR R4',
    fhirText: 'يمكن إعداد تصدير اصطناعي بموافقة من لوحة الصحة. لا تتصل هذه المعاينة بمقدم رعاية أو نظام تبادل معلومات صحية.',
    resources: ['Composition · ملخص', 'QuestionnaireResponse · نتائج الفحص', 'Observation · قياسات تجريبية اختيارية', 'Consent · غرض المستوى C'],
    close: 'إغلاق المعاينة',
  },
} as const;

export default function CarePlansClient({ locale }: { locale: Locale }) {
  const labels = copy[locale];
  const [category, setCategory] = useState<Category>('all');
  const [previewOpen, setPreviewOpen] = useState(false);
  const [notice, setNotice] = useState('');
  const visibleCards = useMemo(() => labels.cards.filter((card) => category === 'all' || card.category === category), [category, labels.cards]);

  return (
    <main className={styles.page}>
      <header className={styles.pageHeading}><div><h1>{labels.title}</h1><p>{labels.subtitle}</p></div></header>
      <div className={styles.tabs} role="tablist" aria-label={locale === 'ar' ? 'فئات خطط الرعاية' : 'Care plan categories'}>
        {(['all', 'digital', 'clinical', 'hardware'] as const).map((value) => <button className={`${styles.tab} ${category === value ? styles.tabActive : ''}`} role="tab" aria-selected={category === value} type="button" onClick={() => setCategory(value)} key={value}>{labels.filters[value]}</button>)}
      </div>
      <section className={styles.careGrid} style={{ marginTop: 18 }}>
        {visibleCards.map((card, index) => (
          <article className={`${styles.card} ${styles.careCard}`} key={card.title}>
            <div className={`${styles.careArtwork} ${index % 4 === 1 ? styles.careArtworkLavender : index % 4 === 2 ? styles.careArtworkGreen : index % 4 === 3 ? styles.careArtworkSand : ''}`}>
              <svg viewBox="0 0 120 80" role="img" aria-label={card.title}>
                <circle cx="40" cy="40" r="27" fill="#fff" opacity=".8" />
                <path d="M18 42h17l8-15 9 30 9-21 7 6h20" fill="none" stroke="#10b981" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                {index === 1 && <circle cx="90" cy="18" r="8" fill="#2563eb" />}
                {index === 2 && <path d="M82 58c0-14 8-22 18-22s18 8 18 22" fill="#2563eb" opacity=".8" />}
                {index === 3 && <rect x="82" y="17" width="20" height="44" rx="6" fill="#2563eb" opacity=".8" />}
              </svg>
              <span className={`${styles.badge} ${index === 0 ? styles.badgeGreen : ''}`}>{card.badge}</span>
            </div>
            <div className={`${styles.row} ${styles.between}`}><h2 className={styles.cardTitle}>{card.title}</h2><strong className={styles.carePrice}>{card.price}</strong></div>
            <p className={styles.cardDescription}>{card.description}</p>
            <div className={styles.row}>
              {card.category === 'clinical'
                ? <button className={styles.button} type="button" onClick={() => setPreviewOpen(true)}>{card.action}</button>
                : <a className={styles.button} href={`/${locale}${card.route}`}>{card.action}</a>}
              {card.category === 'digital' && index === 1 && <button className={`${styles.button} ${styles.buttonSecondary}`} type="button" onClick={() => setNotice(labels.priceNote)}>{locale === 'ar' ? 'معلومات السعر' : 'Pricing note'}</button>}
            </div>
          </article>
        ))}
      </section>
      <p className={styles.disclosure} style={{ marginTop: 18 }}>{labels.priceNote}</p>
      {notice && <p className={styles.statusMessage} role="status">{notice}</p>}
      {previewOpen && (
        <div className={styles.modalBackdrop} role="presentation" onClick={(event) => { if (event.target === event.currentTarget) setPreviewOpen(false); }}>
          <section className={styles.modal} role="dialog" aria-modal="true" aria-labelledby="care-fhir-title">
            <h2 className={styles.cardTitle} id="care-fhir-title">{labels.fhirTitle}</h2>
            <p className={styles.cardDescription}>{labels.fhirText}</p>
            <ul>{labels.resources.map((resource) => <li key={resource}>{resource}</li>)}</ul>
            <div className={styles.row}><a className={styles.button} href={`/${locale}/dashboard`}>{locale === 'ar' ? 'افتح لوحة الصحة' : 'Open Healthspan Dashboard'}</a><button className={`${styles.button} ${styles.buttonSecondary}`} type="button" onClick={() => setPreviewOpen(false)}>{labels.close}</button></div>
          </section>
        </div>
      )}
    </main>
  );
}