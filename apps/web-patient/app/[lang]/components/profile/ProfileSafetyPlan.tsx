'use client';

import { useEffect, useMemo, useState } from 'react';
import { createSafetyPlan, getRegionalProfile, type RegionCode } from '@therapy-sculpt/clinical-core';
import { usePatientPlatform } from '../platform/PatientPlatformProvider';
import CameraVitalsModal from '../vitals/CameraVitalsModal';
import type { CameraVitalsSelection } from '../vitals/CameraVitalsService';
import styles from '../../patient-views.module.css';

type Locale = 'en' | 'ar';
interface Contact { name: string; relationship: string; phone: string; }
interface ProfileState {
  notes: Record<string, string>;
  contacts: Contact[];
  streams: { healthKit: boolean; healthConnect: boolean; cameraPpg: boolean };
  metabolic: { hba1c: string; glucose: string; systolicBp: string };
  safeEnvironment: boolean[];
}

const STORAGE_KEY = 'therapysculpt.safety-plan.v1';
const initialState: ProfileState = {
  notes: {},
  contacts: [{ name: '', relationship: '', phone: '' }, { name: '', relationship: '', phone: '' }, { name: '', relationship: '', phone: '' }],
  streams: { healthKit: false, healthConnect: false, cameraPpg: false },
  metabolic: { hba1c: '', glucose: '', systolicBp: '' },
  safeEnvironment: [false, false, false],
};

const copy = {
  en: {
    title: 'Patient Profile & Safety Plan', subtitle: 'A private, editable demo profile and your six-step Stanley–Brown safety plan.',
    profile: 'Local demo profile', identity: 'No ABDM identity or OAuth account is connected.', region: 'Emergency region', saved: 'Saved locally in this browser',
    plan: 'Stanley–Brown Personal Safety Plan', planNote: 'You can edit these prompts. The plan is available only in this browser in this demo.',
    save: 'Save plan locally', savedNotice: 'Your changes are saved in this browser.',
    contacts: 'Trusted contacts', contactName: 'Name', relationship: 'Relationship', phone: 'Phone number', call: 'Call', text: 'Text',
    streams: 'Connected health streams', streamsNote: 'These controls show local preferences only; this demo does not connect to HealthKit or Health Connect.',
    healthKit: 'Apple HealthKit', healthConnect: 'Android Health Connect', camera: 'Camera PPG (simulation)',
    metabolic: 'Optional metabolic baseline', hba1c: 'HbA1c (%)', glucose: 'Fasting glucose (mg/dL)', bp: 'Systolic BP (mmHg)',
    safeTitle: 'Safe environment checklist', safeItems: ['Ask someone you trust to help secure items that could cause harm.', 'Choose a place where you can stay with another person.', 'Keep your local emergency options easy to find.'],
    stepSixPrompt: 'How will you reduce access to anything you could use to hurt yourself? If there is immediate danger, call the selected regional emergency number.',
    support: 'Emergency options for selected region', noPhone: 'If you are in immediate danger, contact your local emergency service directly.',
    breathe: 'Open box breathing',
  },
  ar: {
    title: 'الملف الشخصي وخطة الأمان', subtitle: 'ملف تجريبي خاص قابل للتعديل وخطة الأمان المكوّنة من ست خطوات.',
    profile: 'ملف تجريبي محلي', identity: 'لا توجد هوية ABDM أو حساب OAuth متصل.', region: 'منطقة الطوارئ', saved: 'محفوظ محلياً في هذا المتصفح',
    plan: 'خطة الأمان الشخصية لستانلي-براون', planNote: 'يمكنك تعديل هذه الإرشادات. لا تتوفر الخطة إلا في هذا المتصفح ضمن العرض.',
    save: 'احفظ الخطة محلياً', savedNotice: 'حُفظت التغييرات في هذا المتصفح.',
    contacts: 'جهات اتصال موثوقة', contactName: 'الاسم', relationship: 'صلة القرابة', phone: 'رقم الهاتف', call: 'اتصال', text: 'رسالة',
    streams: 'مصادر الصحة المتصلة', streamsNote: 'تعرض هذه المفاتيح تفضيلات محلية فقط؛ لا يتصل العرض بـHealthKit أو Health Connect.',
    healthKit: 'Apple HealthKit', healthConnect: 'Android Health Connect', camera: 'PPG بالكاميرا (محاكاة)',
    metabolic: 'خط أساس أيضي اختياري', hba1c: 'HbA1c (%)', glucose: 'الجلوكوز الصائم (mg/dL)', bp: 'ضغط الدم الانقباضي (mmHg)',
    safeTitle: 'قائمة التحقق من البيئة الآمنة', safeItems: ['اطلب من شخص تثق به مساعدتك في تأمين الأشياء التي قد تسبب الأذى.', 'اختر مكاناً يمكنك البقاء فيه مع شخص آخر.', 'احتفظ بخيارات الطوارئ المحلية في مكان يسهل الوصول إليه.'],
    stepSixPrompt: 'كيف ستقلل الوصول إلى أي شيء قد تستخدمه لإيذاء نفسك؟ عند وجود خطر فوري، اتصل برقم الطوارئ الإقليمي المحدد.',
    support: 'خيارات الطوارئ للمنطقة المحددة', noPhone: 'إذا كنت في خطر فوري، تواصل مباشرة مع خدمة الطوارئ المحلية.',
    breathe: 'افتح تمرين التنفس الصندوقي',
  },
} as const;

export default function ProfileSafetyPlan({ locale, showProfile = true }: { locale: Locale; showProfile?: boolean }) {
  const { region } = usePatientPlatform();
  const labels = copy[locale];
  const [form, setForm] = useState<ProfileState>(initialState);
  const [ready, setReady] = useState(false);
  const [saved, setSaved] = useState(false);
  const [showVitals, setShowVitals] = useState(false);
  const [vitals, setVitals] = useState<CameraVitalsSelection | null>(null);
  const regionalProfile = getRegionalProfile(region as RegionCode);
  const plan = useMemo(() => createSafetyPlan(), []);

  useEffect(() => {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null') as Partial<ProfileState> | null;
      if (parsed) setForm({ ...initialState, ...parsed, streams: { ...initialState.streams, ...parsed.streams }, metabolic: { ...initialState.metabolic, ...parsed.metabolic } });
    } catch {
      // Retain a blank plan if stored browser data is malformed.
    }
    setReady(true);
  }, []);

  function updateContact(index: number, field: keyof Contact, value: string) {
    setForm((current) => ({ ...current, contacts: current.contacts.map((contact, position) => position === index ? { ...contact, [field]: value } : contact) }));
    setSaved(false);
  }

  function savePlan() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(form));
      setSaved(true);
    } catch {
      setSaved(false);
    }
  }

  function acceptVitals(selection: CameraVitalsSelection) {
    setVitals(selection);
    setShowVitals(false);
    setForm((current) => ({ ...current, streams: { ...current.streams, cameraPpg: true } }));
  }

  return (
    <main className={styles.page}>
      <header className={styles.pageHeading}><div><h1>{showProfile ? labels.title : labels.plan}</h1><p>{showProfile ? labels.subtitle : labels.planNote}</p></div><span className={styles.badge}>{labels.saved}</span></header>
      {showProfile && (
        <section className={`${styles.card} ${styles.profileHeader}`} style={{ marginBottom: 18 }}>
          <div className={styles.profileIdentity}><div className={styles.profileAvatar}>GD</div><div><h2 className={styles.cardTitle}>{labels.profile}</h2><p className={styles.cardDescription}>{labels.identity}</p></div></div>
          <div className={styles.stack} style={{ gap: 5 }}><span className={styles.muted}>{labels.region}</span><strong>{regionalProfile.regionName[locale]} · {regionalProfile.nationalEmergency}</strong></div>
        </section>
      )}
      <div className={styles.twoColumn}>
        <section className={`${styles.card} ${styles.stack}`}>
          <div><h2 className={styles.cardTitle}>{labels.plan}</h2><p className={styles.cardDescription}>{labels.planNote}</p></div>
          <div className={styles.steps}>
            {plan.steps.map((step) => (
              <article className={styles.stepCard} key={step.step}>
                <h3>{locale === 'ar' ? `الخطوة ${step.step}: ${step.title.ar}` : `Step ${step.step}: ${step.title.en}`}</h3>
                <p className={styles.cardDescription}>{step.step === 6 ? labels.stepSixPrompt : step.prompts[locale][0]}</p>
                {step.step === 2 && <a className={styles.button} href={`/${locale}/calm-mind`}>{labels.breathe}</a>}
                {step.step === 4 && (
                  <div className={styles.stack}>
                    {form.contacts.map((contact, index) => (
                      <div className={styles.stack} key={`contact-${index}`}>
                        <div className={styles.splitMetrics}>
                          <label className={styles.field}>{labels.contactName}<input className={styles.input} value={contact.name} onChange={(event) => updateContact(index, 'name', event.target.value)} /></label>
                          <label className={styles.field}>{labels.relationship}<input className={styles.input} value={contact.relationship} onChange={(event) => updateContact(index, 'relationship', event.target.value)} /></label>
                        </div>
                        <label className={styles.field}>{labels.phone}<input className={styles.input} type="tel" autoComplete="tel" value={contact.phone} onChange={(event) => updateContact(index, 'phone', event.target.value)} /></label>
                        {contact.phone.trim() && <div className={styles.row}><a className={styles.button} href={`tel:${contact.phone}`}>{labels.call}</a><a className={`${styles.button} ${styles.buttonSecondary}`} href={`sms:${contact.phone}`}>{labels.text}</a></div>}
                      </div>
                    ))}
                  </div>
                )}
                {step.step === 5 && (
                  <div className={styles.stack}>
                    <h4>{labels.support} · {regionalProfile.regionName[locale]}</h4>
                    {regionalProfile.routes.filter((route) => route.phone).map((route) => <a className={styles.button} href={`tel:${route.phone}`} key={route.id}>{route.label[locale]} · <span className="tabular-nums">{route.phone}</span></a>)}
                    <p className={styles.muted}>{labels.noPhone}</p>
                  </div>
                )}
                {step.step === 6 && (
                  <div className={styles.stack}>
                    <h4>{labels.safeTitle}</h4>
                    {labels.safeItems.map((item, index) => <label className={styles.listItem} key={item}><input type="checkbox" checked={form.safeEnvironment[index] ?? false} onChange={(event) => setForm((current) => ({ ...current, safeEnvironment: current.safeEnvironment.map((checked, position) => position === index ? event.target.checked : checked) }))} /><span>{item}</span></label>)}
                  </div>
                )}
                <textarea className={styles.textarea} aria-label={step.title[locale]} value={form.notes[String(step.step)] ?? ''} onChange={(event) => { setForm((current) => ({ ...current, notes: { ...current.notes, [String(step.step)]: event.target.value } })); setSaved(false); }} placeholder={locale === 'ar' ? 'اكتب ملاحظة اختيارية...' : 'Add an optional personal note...'} />
              </article>
            ))}
          </div>
          <div className={styles.row}><button className={styles.button} type="button" onClick={savePlan}>{labels.save}</button>{saved && <span className={styles.badgeGreen}>{labels.savedNotice}</span>}</div>
        </section>
        {showProfile && (
          <aside className={styles.stack}>
            <section className={`${styles.card} ${styles.stack}`}>
              <h2 className={styles.cardTitle}>{labels.streams}</h2><p className={styles.muted}>{labels.streamsNote}</p>
              {([
                ['healthKit', labels.healthKit], ['healthConnect', labels.healthConnect], ['cameraPpg', labels.camera],
              ] as const).map(([key, title]) => (
                <label className={styles.switchRow} key={key}><span>{title}</span><input type="checkbox" role="switch" checked={form.streams[key]} onChange={(event) => setForm((current) => ({ ...current, streams: { ...current.streams, [key]: event.target.checked } }))} /></label>
              ))}
              <button className={`${styles.button} ${styles.buttonSecondary}`} type="button" onClick={() => setShowVitals(true)}>{labels.camera}</button>
              {vitals && <p className={styles.statusMessage}>Synthetic demo only · {vitals.pulseBPM} bpm · {vitals.hrvRMSSD} ms</p>}
            </section>
            <section className={`${styles.card} ${styles.stack}`}>
              <h2 className={styles.cardTitle}>{labels.metabolic}</h2>
              <label className={styles.field}>{labels.hba1c}<input className={styles.input} type="number" min="0" step="0.1" value={form.metabolic.hba1c} onChange={(event) => setForm((current) => ({ ...current, metabolic: { ...current.metabolic, hba1c: event.target.value } }))} /></label>
              <label className={styles.field}>{labels.glucose}<input className={styles.input} type="number" min="0" value={form.metabolic.glucose} onChange={(event) => setForm((current) => ({ ...current, metabolic: { ...current.metabolic, glucose: event.target.value } }))} /></label>
              <label className={styles.field}>{labels.bp}<input className={styles.input} type="number" min="0" value={form.metabolic.systolicBp} onChange={(event) => setForm((current) => ({ ...current, metabolic: { ...current.metabolic, systolicBp: event.target.value } }))} /></label>
              <span className={styles.muted}>{labels.saved}</span>
            </section>
          </aside>
        )}
      </div>
      {!ready && <p className={styles.muted} aria-live="polite">{locale === 'ar' ? 'جارٍ تحميل الخطة المحلية…' : 'Loading locally saved plan…'}</p>}
      {showVitals && <CameraVitalsModal locale={locale} onClose={() => setShowVitals(false)} onSelect={acceptVitals} />}
    </main>
  );
}