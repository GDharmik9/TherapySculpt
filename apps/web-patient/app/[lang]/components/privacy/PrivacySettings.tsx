'use client';

import { useEffect, useState } from 'react';
import { createPatientFhirBundle, loadPatientCheckIn, type PatientCheckInSnapshot } from '../platform/patient-data';
import styles from '../../patient-views.module.css';

type Locale = 'en' | 'ar';
interface ConsentState { tierASelfReflection: boolean; tierBClinicianShare: boolean; tierCPrimaryCareHie: boolean; updatedAt?: string; }
interface AuditEvent { id: string; timestamp: string; action: string; actor: string; previousHash: string | null; hash: string; retentionUntil: string; }

const CONSENT_KEY = 'therapysculpt.consent.v1';
const AUDIT_KEY = 'therapysculpt.local-audit.v1';
const initialConsent: ConsentState = { tierASelfReflection: true, tierBClinicianShare: false, tierCPrimaryCareHie: false };

const copy = {
  en: {
    title: 'Privacy, Consent & Security Settings', subtitle: 'Review local sharing preferences and the demo privacy boundary.',
    tiers: [
      ['Tier A · Local self-care', 'Local self-reflection and browser-only preferences. No external sharing.'],
      ['Tier B · Clinician support', 'Optional clinician-sharing preference for a future authenticated workflow. Not connected in this demo.'],
      ['Tier C · Primary-care FHIR brief', 'Allows preparing a synthetic FHIR R4 download in this browser. No HIE transmission is connected.'],
    ],
    enabled: 'Enabled', disabled: 'Disabled', firewall: 'Employer & insurer boundary', firewallText: 'Employer, HR, and insurer roles must not access individual wellbeing data. This probe sends an empty synthetic request and never includes screening answers.',
    test: 'Test unauthorized employer query', live403: 'Verified response: HTTP 403 Forbidden from the configured API.', noApi: 'No public API is configured. The live boundary was not tested; no request was sent.', otherStatus: 'Observed HTTP status', networkError: 'The API could not be reached. No live firewall result can be claimed.',
    log: 'Browser-local audit demonstration', logText: 'SHA-256 links and 25-year retention dates below are local demonstration metadata only—not a server-side WORM record or legal retention guarantee.',
    timestamp: 'Timestamp', action: 'Action', previous: 'Previous hash', hash: 'SHA-256 hash', retention: 'Retention metadata', empty: 'No local privacy events recorded yet.', verify: 'Verify local hash chain', verified: 'Local chain verified', tampered: 'Local chain verification failed',
    export: 'Download my FHIR R4 JSON bundle', exportNote: 'Requires Tier C and a locally saved check-in. The bundle contains synthetic/demo identifiers; it is not sent anywhere.', noConsent: 'Enable Tier C to prepare the download.', noSnapshot: 'Complete a check-in first to create the local bundle.', downloaded: 'Synthetic FHIR bundle downloaded.', copyError: 'Could not create the bundle. Review consent and check-in state.',
    revocation: 'Consent can be changed at any time. Emergency information remains available regardless of optional sharing preferences.',
    copyConsent: 'Copy consent state', revokeAll: 'Revoke all consent', updated: 'Last changed', copied: 'Consent state copied.',
  },
  ar: {
    title: 'الخصوصية والموافقة وإعدادات الأمان', subtitle: 'راجع تفضيلات المشاركة المحلية وحدود الخصوصية في العرض.',
    tiers: [
      ['المستوى A · العناية الذاتية المحلية', 'التأمل الذاتي والتفضيلات داخل المتصفح فقط. لا توجد مشاركة خارجية.'],
      ['المستوى B · دعم المختص', 'تفضيل اختياري لمشاركة البيانات مع مختص في سير عمل موثق مستقبلاً. غير متصل في هذا العرض.'],
      ['المستوى C · ملخص FHIR للرعاية الأولية', 'يسمح بإعداد ملف FHIR R4 اصطناعي للتنزيل في هذا المتصفح. لا يوجد اتصال بنظام تبادل صحي.'],
    ],
    enabled: 'مفعّل', disabled: 'متوقف', firewall: 'حدود وصول أصحاب العمل وشركات التأمين', firewallText: 'يجب ألا تصل أدوار أصحاب العمل والموارد البشرية وشركات التأمين إلى بيانات العافية الفردية. يرسل الاختبار طلباً اصطناعياً فارغاً ولا يتضمن إجابات الفحص.',
    test: 'اختبار استعلام جهة عمل غير مصرح بها', live403: 'تم التحقق من الاستجابة: HTTP 403 Forbidden من واجهة API المحددة.', noApi: 'لم يتم إعداد واجهة API عامة. لم يُختبر الحاجز الحي ولم يُرسل أي طلب.', otherStatus: 'رمز HTTP المرصود', networkError: 'تعذر الوصول إلى API. لا يمكن تأكيد نتيجة حية للحاجز.',
    log: 'سجل تدقيق تجريبي محلي', logText: 'روابط SHA-256 وتواريخ الاحتفاظ لمدة 25 عاماً أدناه بيانات تجريبية محلية فقط، وليست سجلاً خادمياً غير قابل للتغيير أو ضماناً قانونياً للاحتفاظ.',
    timestamp: 'الوقت', action: 'الإجراء', previous: 'التجزئة السابقة', hash: 'تجزئة SHA-256', retention: 'بيانات الاحتفاظ', empty: 'لا توجد أحداث خصوصية محلية بعد.', verify: 'تحقق من سلسلة التجزئة', verified: 'تم التحقق من السلسلة المحلية', tampered: 'فشل التحقق من السلسلة المحلية',
    export: 'تنزيل حزمة FHIR R4 بصيغة JSON', exportNote: 'يتطلب المستوى C وفحصاً محفوظاً محلياً. تحتوي الحزمة على معرّفات تجريبية اصطناعية ولا يتم إرسالها.', noConsent: 'فعّل المستوى C لإعداد التنزيل.', noSnapshot: 'أكمل الفحص أولاً لإنشاء الحزمة المحلية.', downloaded: 'تم تنزيل حزمة FHIR الاصطناعية.', copyError: 'تعذر إنشاء الحزمة. راجع الموافقة والفحص.',
    revocation: 'يمكن تغيير الموافقة في أي وقت. تبقى معلومات الطوارئ متاحة بغض النظر عن خيارات المشاركة.',
    copyConsent: 'نسخ حالة الموافقة', revokeAll: 'إلغاء جميع الموافقات', updated: 'آخر تغيير', copied: 'تم نسخ حالة الموافقة.',
  },
} as const;

function canonicalEvent(event: Omit<AuditEvent, 'hash'>): string {
  return JSON.stringify({ id: event.id, timestamp: event.timestamp, action: event.action, actor: event.actor, previousHash: event.previousHash, retentionUntil: event.retentionUntil });
}

async function sha256(value: string): Promise<string | null> {
  if (!globalThis.crypto?.subtle) return null;
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value));
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('');
}

export default function PrivacySettings({ locale }: { locale: Locale }) {
  const labels = copy[locale];
  const [consent, setConsent] = useState<ConsentState>(initialConsent);
  const [events, setEvents] = useState<AuditEvent[]>([]);
  const [status, setStatus] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    try {
      const current = JSON.parse(localStorage.getItem(CONSENT_KEY) ?? 'null') as ConsentState | null;
      if (current) setConsent({ ...initialConsent, ...current });
      else {
        const legacy = JSON.parse(localStorage.getItem('consent') ?? 'null') as { tier: 'A' | 'B' | 'C'; isRevoked: boolean }[] | null;
        if (Array.isArray(legacy)) setConsent({ tierASelfReflection: !legacy.find((item) => item.tier === 'A')?.isRevoked, tierBClinicianShare: !legacy.find((item) => item.tier === 'B')?.isRevoked, tierCPrimaryCareHie: !legacy.find((item) => item.tier === 'C')?.isRevoked });
      }
      const savedEvents = JSON.parse(localStorage.getItem(AUDIT_KEY) ?? '[]') as AuditEvent[];
      if (Array.isArray(savedEvents)) setEvents(savedEvents);
    } catch {
      setEvents([]);
    }
  }, []);

  async function appendAudit(action: string) {
    const timestamp = new Date().toISOString();
    const retentionDate = new Date(timestamp);
    retentionDate.setFullYear(retentionDate.getFullYear() + 25);
    const previousHash = events.at(-1)?.hash ?? null;
    const eventWithoutHash = {
      id: `local-${Date.now()}`,
      timestamp,
      action,
      actor: 'PATIENT:LOCAL_DEMO',
      previousHash,
      retentionUntil: retentionDate.toISOString(),
    };
    const hash = await sha256(canonicalEvent(eventWithoutHash));
    const next = [...events, { ...eventWithoutHash, hash: hash ?? 'UNAVAILABLE' }];
    setEvents(next);
    try { localStorage.setItem(AUDIT_KEY, JSON.stringify(next)); } catch { /* Local view remains usable without storage. */ }
  }

  async function updateConsent(key: keyof Omit<ConsentState, 'updatedAt'>) {
    const next = { ...consent, [key]: !consent[key], updatedAt: new Date().toISOString() };
    setConsent(next);
    try {
      localStorage.setItem(CONSENT_KEY, JSON.stringify(next));
      const legacy = (['A', 'B', 'C'] as const).map((tier) => ({
        tier,
        title: `Tier ${tier}`,
        description: 'Locally stored demo preference.',
        isRevoked: tier === 'A' ? !next.tierASelfReflection : tier === 'B' ? !next.tierBClinicianShare : !next.tierCPrimaryCareHie,
        revokedAt: next.updatedAt,
      }));
      localStorage.setItem('consent', JSON.stringify(legacy));
    } catch {
      setStatus(locale === 'ar' ? 'تعذر حفظ الموافقة في المتصفح.' : 'Consent preference could not be saved in this browser.');
    }
    await appendAudit(`CONSENT_TOGGLE_${key}`);
  }

  async function revokeAllConsent() {
    const next: ConsentState = { tierASelfReflection: false, tierBClinicianShare: false, tierCPrimaryCareHie: false, updatedAt: new Date().toISOString() };
    setConsent(next);
    try { localStorage.setItem(CONSENT_KEY, JSON.stringify(next)); } catch { /* Browser storage is optional. */ }
    await appendAudit('CONSENT_REVOKE_ALL');
  }

  async function copyConsent() {
    try {
      await navigator.clipboard.writeText(JSON.stringify(consent, null, 2));
      setStatus(labels.copied);
    } catch {
      setStatus(locale === 'ar' ? 'تعذر الوصول إلى الحافظة.' : 'Clipboard access is unavailable.');
    }
  }

  async function testEmployerBoundary() {
    setBusy(true);
    setStatus('');
    const configuredApiUrl = process.env.NEXT_PUBLIC_API_URL;
    let action = 'EMPLOYER_BLOCK_TEST_UNVERIFIED';
    try {
      if (!configuredApiUrl) {
        setStatus(labels.noApi);
      } else {
        const response = await fetch(`${configuredApiUrl.replace(/\/$/, '')}/screenings`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'x-role': 'EMPLOYER' },
          body: '{}',
          signal: AbortSignal.timeout(5000),
        });
        if (response.status === 403) {
          action = 'EMPLOYER_BLOCK_TEST_403';
          setStatus(labels.live403);
        } else {
          setStatus(`${labels.otherStatus}: ${response.status}. ${locale === 'ar' ? 'لم يتم تأكيد استجابة 403.' : 'A 403 response was not verified.'}`);
        }
      }
    } catch {
      setStatus(labels.networkError);
    } finally {
      await appendAudit(action);
      setBusy(false);
    }
  }

  async function verifyChain() {
    let previousHash: string | null = null;
    let valid = true;
    for (const event of events) {
      const { hash, ...withoutHash } = event;
      if (event.previousHash !== previousHash || hash === 'UNAVAILABLE' || await sha256(canonicalEvent(withoutHash)) !== hash) {
        valid = false;
        break;
      }
      previousHash = hash;
    }
    setStatus(valid ? labels.verified : labels.tampered);
  }

  function downloadFhir() {
    setStatus('');
    if (!consent.tierCPrimaryCareHie) { setStatus(labels.noConsent); return; }
    const snapshot: PatientCheckInSnapshot | null = loadPatientCheckIn();
    if (!snapshot) { setStatus(labels.noSnapshot); return; }
    try {
      const bundle = createPatientFhirBundle(snapshot, true);
      if (!bundle) { setStatus(labels.noConsent); return; }
      const blob = new Blob([JSON.stringify(bundle, null, 2)], { type: 'application/fhir+json' });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = 'therapysculpt-synthetic-fhir-r4-summary.json';
      anchor.click();
      URL.revokeObjectURL(url);
      setStatus(labels.downloaded);
      void appendAudit('FHIR_R4_LOCAL_DOWNLOAD');
    } catch {
      setStatus(labels.copyError);
    }
  }

  const consentItems = [
    { key: 'tierASelfReflection' as const, label: labels.tiers[0][0], description: labels.tiers[0][1] },
    { key: 'tierBClinicianShare' as const, label: labels.tiers[1][0], description: labels.tiers[1][1] },
    { key: 'tierCPrimaryCareHie' as const, label: labels.tiers[2][0], description: labels.tiers[2][1] },
  ];

  return (
    <main className={styles.page}>
      <header className={styles.pageHeading}><div><h1>{labels.title}</h1><p>{labels.subtitle}</p></div></header>
      <section className={styles.threeMetricCards} aria-label={labels.title}>
        {consentItems.map((item) => (
          <article className={`${styles.card} ${styles.stack}`} key={item.key}>
            <div className={`${styles.row} ${styles.between}`}><h2 className={styles.cardTitle}>{item.label}</h2><button className={`${styles.button} ${styles.buttonSecondary}`} role="switch" aria-checked={consent[item.key]} type="button" onClick={() => void updateConsent(item.key)}>{consent[item.key] ? labels.enabled : labels.disabled}</button></div>
            <p className={styles.cardDescription}>{item.description}</p>
            <span className={`${styles.badge} ${consent[item.key] ? styles.badgeGreen : ''}`}>{consent[item.key] ? labels.enabled : labels.disabled}</span>
            {consent.updatedAt && <span className={styles.muted}>{labels.updated}: {consent.updatedAt}</span>}
          </article>
        ))}
      </section>
      <p className={styles.disclosure} style={{ marginTop: 16 }}>{labels.revocation}</p>
      <div className={styles.row} style={{ marginTop: 12 }}>
        <button className={`${styles.button} ${styles.buttonSecondary}`} type="button" onClick={() => void copyConsent()}>{labels.copyConsent}</button>
        <button className={`${styles.button} ${styles.buttonSecondary}`} type="button" onClick={() => void revokeAllConsent()}>{labels.revokeAll}</button>
      </div>

      <section className={`${styles.card} ${styles.stack}`} style={{ marginTop: 18 }} aria-labelledby="firewall-title">
        <div><h2 className={styles.cardTitle} id="firewall-title">{labels.firewall}</h2><p className={styles.cardDescription}>{labels.firewallText}</p></div>
        <button className={styles.button} type="button" disabled={busy} onClick={() => void testEmployerBoundary()}>{busy ? '…' : labels.test}</button>
        {status && <p className={styles.statusMessage} role="status">{status}</p>}
      </section>

      <section className={`${styles.card} ${styles.stack}`} style={{ marginTop: 18 }}>
        <div><h2 className={styles.cardTitle}>{labels.log}</h2><p className={styles.cardDescription}>{labels.logText}</p></div>
        <div className={styles.auditTableWrap}>
          <table className={styles.auditTable}>
            <thead><tr><th>{labels.timestamp}</th><th>{labels.action}</th><th>{labels.previous}</th><th>{labels.hash}</th><th>{labels.retention}</th></tr></thead>
            <tbody>
              {events.length === 0 ? <tr><td colSpan={5}>{labels.empty}</td></tr> : [...events].reverse().map((event) => <tr key={event.id}><td className="tabular-nums">{event.timestamp}</td><td>{event.action}</td><td className={styles.auditHash}>{event.previousHash ?? 'GENESIS'}</td><td className={styles.auditHash}>{event.hash}</td><td className="tabular-nums">{event.retentionUntil}</td></tr>)}
            </tbody>
          </table>
        </div>
        <button className={`${styles.button} ${styles.buttonSecondary}`} type="button" onClick={() => void verifyChain()}>{labels.verify}</button>
      </section>

      <section className={`${styles.card} ${styles.stack}`} style={{ marginTop: 18 }}>
        <h2 className={styles.cardTitle}>{labels.export}</h2><p className={styles.cardDescription}>{labels.exportNote}</p>
        <button className={styles.button} type="button" disabled={!consent.tierCPrimaryCareHie} onClick={downloadFhir}>{labels.export}</button>
        {status && <p className={styles.statusMessage} role="status">{status}</p>}
      </section>
    </main>
  );
}