'use client';

import { useEffect, useMemo, useState } from 'react';
import { calculateHealthspanResilienceIndex } from '@therapy-sculpt/clinical-core';
import { hasTierCConsent, loadPatientCheckIn, type PatientCheckInSnapshot, createSyntheticTelemetry, createPatientFhirBundle } from '../components/platform/patient-data';
import type { Bundle } from '@therapy-sculpt/fhir-models';
import styles from '../patient-views.module.css';

type Locale = 'en' | 'ar';
type WindowDays = 7 | 14 | 30;

const demoResult = calculateHealthspanResilienceIndex({
  phq9Score: 8,
  gad7Score: 6,
  scoffCount: 1,
  psychometricVelocityDelta: 0,
  wearables: {
    restingHeartRate: [68, 70, 69, 71, 70, 69, 70],
    hrv: [60, 58, 62, 59, 61, 57, 60],
    sleepEfficiency: [85, 83, 84, 86, 82, 85, 84],
  },
  metabolic: { hba1c: 5.5, fastingGlucose: 95, systolicBP: 125 },
});

const demoSnapshot: PatientCheckInSnapshot = {
  instrument: 'PHQ-9', phq9Score: 8, gad7Score: 6, scoffScore: 1, phq9Question9: 0,
  answeredItems: 9, totalItems: 9, healthspanIndex: demoResult.index,
  healthspanRiskTier: demoResult.neuroMetabolicRiskTier, signalConfidence: demoResult.signalConfidence,
  restingHeartRate: 70, hrv: 60, sleepEfficiency: 84, hba1c: 5.5, fastingGlucose: 95, systolicBP: 125,
  recordedAt: '2026-11-30T08:00:00.000Z',
};

const copy = {
  en: {
    title: 'Patient Healthspan Dashboard',
    subtitle: 'A local view of screening, optional signals, and longitudinal synthetic examples.',
    demo: 'Synthetic demo example',
    local: 'Latest check-in stored in this browser',
    index: 'Preventive Healthspan Index',
    psychometric: 'Psychometric summary',
    confidence: 'Signal availability',
    indexDisclaimer: 'Higher index values indicate more signal load. This is a screening aid, not a medical diagnosis.',
    phq: 'PHQ-9', gad: 'GAD-7', score: 'Total score', of: 'of',
    checkin: 'Check-in completion', wearable: 'Wearable / PPG history', metabolic: 'Metabolic context',
    checkinNote: 'Question completion only; not a severity or diagnosis.',
    unavailable: 'Not supplied', available: 'Synthetic values available',
    trends: 'Autonomic & sleep trends', range: 'Time window',
    hrv: 'Heart-rate variability', rhr: 'Resting heart rate', sleep: 'Sleep efficiency',
    demoChart: 'Synthetic illustrative series; not connected device telemetry.',
    exportTitle: 'FHIR R4 summary for your doctor',
    exportText: 'A local JSON preview can be created only after Tier-C primary-care consent is enabled. No data is sent to an HIE from this demo.',
    export: 'Prepare FHIR R4 bundle', consentNeeded: 'Enable Tier-C consent in Privacy & Settings to prepare an export.',
    download: 'Download JSON', close: 'Close', bundleTitle: 'FHIR R4 document bundle · synthetic identifiers',
    error: 'Could not prepare the demo bundle. Check the consent setting and try again.',
  },
  ar: {
    title: 'لوحة الصحة والعافية',
    subtitle: 'عرض محلي للفحص والإشارات الاختيارية وأمثلة اصطناعية طويلة الأمد.',
    demo: 'مثال تجريبي اصطناعي',
    local: 'آخر فحص محفوظ في هذا المتصفح',
    index: 'مؤشر الصحة والعافية الوقائية',
    psychometric: 'ملخص الفحص النفسي',
    confidence: 'توفر الإشارات',
    indexDisclaimer: 'تشير القيم الأعلى إلى عبء أكبر للمؤشرات. هذا فحص وليس تشخيصاً طبياً.',
    phq: 'PHQ-9', gad: 'GAD-7', score: 'النتيجة', of: 'من',
    checkin: 'اكتمال الفحص', wearable: 'سجل الأجهزة / PPG', metabolic: 'السياق الأيضي',
    checkinNote: 'اكتمال الإجابات فقط، وليس شدة الأعراض أو تشخيصاً.',
    unavailable: 'غير متوفر', available: 'قيم اصطناعية متاحة',
    trends: 'اتجاهات الجهاز العصبي والنوم', range: 'الفترة الزمنية',
    hrv: 'تغير نبض القلب', rhr: 'نبض الراحة', sleep: 'كفاءة النوم',
    demoChart: 'سلاسل توضيحية اصطناعية؛ ليست بيانات أجهزة متصلة.',
    exportTitle: 'ملخص FHIR R4 لطبيبك',
    exportText: 'لا يمكن إعداد معاينة JSON محلية إلا بعد تفعيل موافقة الرعاية الأولية من المستوى C. لا تُرسل البيانات إلى نظام تبادل صحي من هذا العرض.',
    export: 'إعداد حزمة FHIR R4', consentNeeded: 'فعّل موافقة المستوى C من إعدادات الخصوصية لإعداد التصدير.',
    download: 'تنزيل JSON', close: 'إغلاق', bundleTitle: 'حزمة مستندات FHIR R4 · معرّفات اصطناعية',
    error: 'تعذر إعداد الحزمة التجريبية. تحقق من الموافقة ثم أعد المحاولة.',
  },
} as const;

function polyline(values: number[], width = 360, height = 88): string {
  const minimum = Math.min(...values);
  const maximum = Math.max(...values);
  const span = Math.max(1, maximum - minimum);
  return values.map((value, index) => {
    const x = 8 + (index / Math.max(1, values.length - 1)) * (width - 16);
    const y = height - 8 - ((value - minimum) / span) * (height - 24);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(' ');
}

export default function DashboardClient({ locale }: { locale: Locale }) {
  const labels = copy[locale];
  const [snapshot, setSnapshot] = useState<PatientCheckInSnapshot>(demoSnapshot);
  const [days, setDays] = useState<WindowDays>(7);
  const [tierCEnabled, setTierCEnabled] = useState(false);
  const [bundle, setBundle] = useState<Bundle | null>(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    setSnapshot(loadPatientCheckIn() ?? demoSnapshot);
    setTierCEnabled(hasTierCConsent());
  }, []);

  const points = useMemo(() => createSyntheticTelemetry(days), [days]);
  const trends = useMemo(() => ({
    hrv: points.map((point) => point.hrv),
    restingHeartRate: points.map((point) => point.restingHeartRate),
    sleepEfficiency: points.map((point) => point.sleepEfficiency),
  }), [points]);
  const completion = Math.round((snapshot.answeredItems / Math.max(1, snapshot.totalItems)) * 100);
  const wearableAvailability = snapshot.hrv === undefined || snapshot.restingHeartRate === undefined ? 0 : 100;
  const metabolicAvailability = snapshot.hba1c === undefined && snapshot.fastingGlucose === undefined && snapshot.systolicBP === undefined ? 0 : 100;

  function prepareBundle() {
    setMessage('');
    if (!tierCEnabled) {
      setMessage(labels.consentNeeded);
      return;
    }
    try {
      const created = createPatientFhirBundle(snapshot, true);
      if (!created) throw new Error('FHIR_CONSENT_REQUIRED');
      setBundle(created);
    } catch {
      setMessage(labels.error);
    }
  }

  function downloadBundle() {
    if (!bundle) return;
    const blob = new Blob([JSON.stringify(bundle, null, 2)], { type: 'application/fhir+json' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'therapysculpt-synthetic-fhir-r4-summary.json';
    anchor.click();
    URL.revokeObjectURL(url);
  }

  const chartCards = [
    { key: 'hrv' as const, label: labels.hrv, color: '#10b981', unit: 'ms' },
    { key: 'restingHeartRate' as const, label: labels.rhr, color: '#475569', unit: 'bpm' },
    { key: 'sleepEfficiency' as const, label: labels.sleep, color: '#2563eb', unit: '%' },
  ];

  return (
    <main className={styles.page}>
      <header className={styles.pageHeading}>
        <div><h1>{labels.title}</h1><p>{labels.subtitle}</p></div>
        <span className={`${styles.badge} ${styles.badgeGreen}`}>{labels.demo}</span>
      </header>

      <section className={styles.threeMetricCards} aria-label={labels.title}>
        <article className={`${styles.card} ${styles.stack}`}>
          <div className={`${styles.row} ${styles.between}`}><h2 className={styles.cardTitle}>{labels.index}</h2><span className={`${styles.badge} ${styles.badgeGreen}`}>{snapshot.healthspanRiskTier.replaceAll('_', ' ')}</span></div>
          <div className={styles.gauge}>
            <svg className={styles.gaugeRing} viewBox="0 0 100 100" role="img" aria-label={`${snapshot.healthspanIndex} / 100`}>
              <circle cx="50" cy="50" r="42" fill="none" stroke="#f1f5f9" strokeWidth="9" />
              <circle cx="50" cy="50" r="42" fill="none" stroke="#10b981" strokeWidth="9" strokeLinecap="round" strokeDasharray={`${263.9 * snapshot.healthspanIndex / 100} 263.9`} transform="rotate(-90 50 50)" />
              <text x="50" y="55" textAnchor="middle" fill="#0f172a" fontSize="20" fontWeight="700">{snapshot.healthspanIndex}</text>
            </svg>
            <div className={styles.gaugeCopy}><strong>{snapshot.healthspanIndex} / 100</strong><p>{labels.indexDisclaimer}</p></div>
          </div>
        </article>

        <article className={`${styles.card} ${styles.stack}`}>
          <h2 className={styles.cardTitle}>{labels.psychometric}</h2>
          <div className={styles.splitMetrics}>
            {[{ name: labels.phq, score: snapshot.phq9Score, max: 27 }, { name: labels.gad, score: snapshot.gad7Score, max: 21 }].map((item) => (
              <div className={styles.resultTile} key={item.name}><span className={styles.muted}>{item.name}</span><strong className="tabular-nums">{item.score}<small className={styles.muted}> / {item.max}</small></strong><span className={styles.muted}>{labels.score}</span></div>
            ))}
          </div>
          <p className={styles.muted}>{labels.local}</p>
        </article>

        <article className={`${styles.card} ${styles.stack}`}>
          <div className={`${styles.row} ${styles.between}`}><h2 className={styles.cardTitle}>{labels.confidence}</h2><span className={`${styles.badge} ${styles.badgeGreen}`}>{snapshot.signalConfidence}%</span></div>
          {[
            { label: labels.checkin, value: completion, note: labels.checkinNote },
            { label: labels.wearable, value: wearableAvailability, note: wearableAvailability ? labels.available : labels.unavailable },
            { label: labels.metabolic, value: metabolicAvailability, note: metabolicAvailability ? labels.available : labels.unavailable },
          ].map((item) => (
            <div className={styles.stack} style={{ gap: 5 }} key={item.label}>
              <div className={`${styles.row} ${styles.between}`}><span className={styles.muted}>{item.label}</span><strong className="tabular-nums">{item.value}%</strong></div>
              <div className={styles.progressTrack}><div className={styles.progressValue} style={{ width: `${item.value}%`, background: '#10b981' }} /></div>
              <span className={styles.muted}>{item.note}</span>
            </div>
          ))}
        </article>
      </section>

      <section className={`${styles.card} ${styles.stack}`} style={{ marginTop: 18 }} aria-labelledby="trend-title">
        <div className={`${styles.row} ${styles.between}`}>
          <div><h2 className={styles.cardTitle} id="trend-title">{labels.trends}</h2><p className={styles.cardDescription}>{labels.demoChart}</p></div>
          <div className={styles.tabs} role="tablist" aria-label={labels.range}>
            {([7, 14, 30] as const).map((value) => <button className={`${styles.tab} ${days === value ? styles.tabActive : ''}`} role="tab" aria-selected={days === value} type="button" onClick={() => setDays(value)} key={value}>{value}D</button>)}
          </div>
        </div>
        <div className={styles.threeMetricCards}>
          {chartCards.map((chart) => {
            const values = trends[chart.key];
            return (
              <article className={styles.chartWrap} key={chart.key}>
                <div className={`${styles.row} ${styles.between}`}><strong>{chart.label}</strong><span className="tabular-nums">{values.at(-1)} {chart.unit}</span></div>
                <svg className={styles.chart} viewBox="0 0 360 100" role="img" aria-label={`${chart.label}, ${days} day synthetic trend`}>
                  {[24, 50, 76].map((y) => <line key={y} x1="8" x2="352" y1={y} y2={y} stroke="#e2e8f0" strokeDasharray="4 5" />)}
                  <polyline points={polyline(values)} fill="none" stroke={chart.color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <div className={`${styles.row} ${styles.between} ${styles.muted}`}><span>{days}D</span><span>{chart.label}</span></div>
              </article>
            );
          })}
        </div>
      </section>

      <section className={styles.twoColumn} style={{ marginTop: 18 }}>
        <article className={`${styles.card} ${styles.stack}`}>
          <h2 className={styles.cardTitle}>{labels.exportTitle}</h2>
          <p className={styles.cardDescription}>{labels.exportText}</p>
          {!tierCEnabled && <p className={styles.disclosure}>{labels.consentNeeded} <a href={`/${locale}/privacy`}>{locale === 'ar' ? 'إعدادات الخصوصية' : 'Privacy & Settings'}</a></p>}
          <button className={styles.button} type="button" onClick={prepareBundle} disabled={!tierCEnabled}>{labels.export}</button>
          {message && <p className={styles.statusMessage} role="status">{message}</p>}
        </article>
        <article className={`${styles.card} ${styles.stack}`}>
          <h2 className={styles.cardTitle}>{labels.local}</h2>
          <p className={styles.cardDescription}>{new Date(snapshot.recordedAt).toLocaleString(locale === 'ar' ? 'ar' : 'en')}</p>
          <span className={styles.muted}>{labels.demo} · {snapshot.instrument} · {snapshot.answeredItems}/{snapshot.totalItems}</span>
        </article>
      </section>

      {bundle && (
        <div className={styles.modalBackdrop} role="presentation" onClick={(event) => { if (event.target === event.currentTarget) setBundle(null); }}>
          <section className={styles.modal} role="dialog" aria-modal="true" aria-labelledby="bundle-title">
            <div className={`${styles.row} ${styles.between}`}><h2 className={styles.cardTitle} id="bundle-title">{labels.bundleTitle}</h2><button className={`${styles.button} ${styles.buttonSecondary}`} type="button" onClick={() => setBundle(null)}>{labels.close}</button></div>
            <pre style={{ maxHeight: '55vh', overflow: 'auto', borderRadius: 8, background: '#f1f5f9', padding: 14, fontSize: 11 }}>{JSON.stringify(bundle, null, 2)}</pre>
            <button className={styles.button} type="button" onClick={downloadBundle}>{labels.download}</button>
          </section>
        </div>
      )}
    </main>
  );
}