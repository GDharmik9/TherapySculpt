'use client';

import { useEffect, useState } from 'react';
import { calmMind, cbtModules } from '@therapy-sculpt/therapy-content';
import styles from '../../patient-views.module.css';

type Locale = 'en' | 'ar';

const copy = {
  en: {
    title: 'Calm Mind Tools & Self-Care',
    subtitle:
      'A gentle space for guided breathing, sensory grounding, and educational reflection.',
    breathing: 'Live box breathing pacer',
    phase: ['Inhale', 'Hold', 'Exhale', 'Hold'],
    start: 'Start',
    pause: 'Pause',
    resume: 'Resume',
    reset: 'Reset',
    cycles: 'Completed cycles',
    seconds: 'seconds',
    grounding: '5-4-3-2-1 sensory grounding',
    groundingHelp:
      'Notice each item at your own pace. You can pause or stop at any time.',
    complete: 'steps complete',
    cbt: 'Guided thought reflection',
    thought: 'Automatic thought',
    distortion: 'Thinking pattern (optional)',
    balanced: 'A more balanced perspective',
    prefill: 'Demo pre-fill',
    save: 'Save reflection locally',
    saved: 'Reflection saved in this browser only.',
    programs: 'Four-week self-guided programs',
    disclaimer:
      'Educational self-care content only—not therapy, diagnosis, or a substitute for clinical care.',
    chapters: 'CBT educational micro-chapters',
    programNames: [
      'Sleep routine reset',
      'Stress & recovery habits',
      'Everyday resilience practice',
    ],
    programDescriptions: [
      'Explore a steady wind-down routine and sleep-friendly habits.',
      'Practice short pauses, paced breathing, and recovery check-ins.',
      'Build small reflection and grounding habits over four weeks.',
    ],
    patterns: [
      'All-or-nothing thinking',
      'Overgeneralizing',
      'Mind-reading',
      'Catastrophizing',
      'Other / not sure',
    ],
  },
  ar: {
    title: 'أدوات الهدوء والعناية الذاتية',
    subtitle: 'مساحة هادئة للتنفس الموجّه والتأريض الحسي والتأمل التثقيفي.',
    breathing: 'منظم التنفس الصندوقي',
    phase: ['شهيق', 'حبس النفس', 'زفير', 'حبس النفس'],
    start: 'ابدأ',
    pause: 'إيقاف مؤقت',
    resume: 'استئناف',
    reset: 'إعادة',
    cycles: 'الدورات المكتملة',
    seconds: 'ثانية',
    grounding: 'التأريض الحسي 5-4-3-2-1',
    groundingHelp:
      'لاحظ كل عنصر بالوتيرة التي تناسبك. يمكنك التوقف أو الاستراحة في أي وقت.',
    complete: 'خطوات مكتملة',
    cbt: 'تأمل موجّه في الأفكار',
    thought: 'الفكرة التلقائية',
    distortion: 'نمط التفكير (اختياري)',
    balanced: 'منظور أكثر توازناً',
    prefill: 'تعبئة تجريبية',
    save: 'احفظ التأمل محلياً',
    saved: 'حُفظ التأمل في هذا المتصفح فقط.',
    programs: 'برامج ذاتية لأربعة أسابيع',
    disclaimer:
      'محتوى تثقيفي للعناية الذاتية فقط، وليس علاجاً أو تشخيصاً أو بديلاً عن الرعاية السريرية.',
    chapters: 'فصول تثقيفية قصيرة حول CBT',
    programNames: [
      'تنظيم روتين النوم',
      'عادات التعافي من الضغط',
      'ممارسة المرونة اليومية',
    ],
    programDescriptions: [
      'استكشف روتيناً هادئاً قبل النوم وعادات داعمة له.',
      'جرّب وقفات قصيرة وتنفساً منظماً ومراجعات للتعافي.',
      'ابنِ عادات صغيرة للتأمل والتأريض على مدى أربعة أسابيع.',
    ],
    patterns: [
      'تفكير الكل أو لا شيء',
      'التعميم المفرط',
      'قراءة الأفكار',
      'توقع الأسوأ',
      'أخرى / لست متأكداً',
    ],
  },
} as const;

const grounding = [
  { count: 5, en: 'things you can see', ar: 'أشياء يمكنك رؤيتها' },
  { count: 4, en: 'things you can physically feel', ar: 'أشياء يمكنك لمسها' },
  { count: 3, en: 'sounds you can hear', ar: 'أصوات يمكنك سماعها' },
  { count: 2, en: 'scents you can notice', ar: 'روائح يمكنك ملاحظتها' },
  {
    count: 1,
    en: 'taste you can notice or a sip of water',
    ar: 'طعم تلاحظه أو رشفة ماء',
  },
];

export default function CalmMindStudio({ locale }: { locale: Locale }) {
  const [exerciseId, setExerciseId] = useState('box-breathing');
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [elapsed, setElapsed] = useState(0);
  const [groundingChecks, setGroundingChecks] = useState<boolean[]>(
    Array(5).fill(false),
  );
  const [automaticThought, setAutomaticThought] = useState('');
  const [distortion, setDistortion] = useState('');
  const [balancedThought, setBalancedThought] = useState('');
  const [saved, setSaved] = useState(false);
  const exercise =
    calmMind.breathing.find((item) => item.id === exerciseId) ??
    calmMind.breathing[0]!;
  const labels = copy[locale];
  const durations = exercise.phasesSeconds;
  const cycleSeconds = durations.reduce((sum, seconds) => sum + seconds, 0);
  const withinCycle = elapsed % cycleSeconds;
  let phase = 0;
  let phaseStart = 0;
  durations.forEach((duration, index) => {
    if (withinCycle >= phaseStart + duration) {
      phase = index + 1;
      phaseStart += duration;
    }
  });
  const secondsLeft = Math.max(
    1,
    Math.ceil((durations[phase] ?? 4) - (withinCycle - phaseStart)),
  );
  const cycles = Math.floor(elapsed / cycleSeconds);
  const phaseLabel = labels.phase[phase] ?? labels.phase[0];
  const circleScale = phase === 0 ? 1.12 : phase === 2 ? 0.88 : 1;

  useEffect(() => {
    if (startedAt === null) return;
    const timer = setInterval(
      () => setElapsed(Math.floor((Date.now() - startedAt) / 1000)),
      250,
    );
    return () => clearInterval(timer);
  }, [startedAt]);

  function selectExercise(id: string) {
    setExerciseId(id);
    setStartedAt(null);
    setElapsed(0);
  }

  function prefillJournal() {
    setAutomaticThought(
      locale === 'ar'
        ? 'إذا أخطأت مرة واحدة فسأفشل دائماً.'
        : 'If I make one mistake, I will always fail.',
    );
    setDistortion('all-or-nothing');
    setBalancedThought(
      locale === 'ar'
        ? 'خطأ واحد لا يحدد النتيجة كلها. يمكنني التعلم وتجربة خطوة أخرى.'
        : 'One mistake does not decide the whole outcome. I can learn and try another step.',
    );
    setSaved(false);
  }

  function saveJournal() {
    try {
      const entry = {
        automaticThought,
        distortion,
        balancedThought,
        savedAt: new Date().toISOString(),
      };
      const previous = JSON.parse(
        localStorage.getItem('therapysculpt.cbt-reflections.v1') ?? '[]',
      ) as unknown[];
      localStorage.setItem(
        'therapysculpt.cbt-reflections.v1',
        JSON.stringify([...previous.slice(-19), entry]),
      );
      setSaved(true);
    } catch {
      setSaved(false);
    }
  }

  return (
    <main className={styles.page}>
      <header className={styles.pageHeading}>
        <div>
          <h1>{labels.title}</h1>
          <p>{labels.subtitle}</p>
        </div>
        <span className={styles.badge}>{labels.disclaimer}</span>
      </header>
      <section className={styles.threeMetricCards}>
        <article className={`${styles.card} ${styles.stack}`}>
          <span className={styles.badge}>{labels.breathing}</span>
          <h2 className={styles.cardTitle}>
            {calmMind.breathing.find((item) => item.id === exerciseId)?.name[
              locale
            ] ?? labels.breathing}
          </h2>
          <label
            className={styles.field}
            htmlFor="breathing-exercise"
          >
            {locale === 'ar' ? 'اختر تمريناً' : 'Choose an exercise'}
            <select
              className={styles.select}
              id="breathing-exercise"
              value={exerciseId}
              onChange={(event) => selectExercise(event.target.value)}
            >
              {calmMind.breathing.map((item) => (
                <option
                  key={item.id}
                  value={item.id}
                >
                  {item.name[locale]}
                </option>
              ))}
            </select>
          </label>
          <div className={styles.breathingStage}>
            <div
              className={styles.breathingCircle}
              role="timer"
              aria-live="polite"
              style={{
                transform: `scale(${startedAt === null ? 1 : circleScale})`,
                transitionDuration: `${durations[phase] ?? 4}s`,
              }}
            >
              <strong>{phaseLabel}</strong>
              <span className="tabular-nums">{secondsLeft}</span>
              <small>{labels.seconds}</small>
            </div>
          </div>
          <p className={styles.muted}>
            {labels.cycles}: <strong className="tabular-nums">{cycles}</strong>
          </p>
          <div className={styles.row}>
            <button
              className={styles.button}
              type="button"
              onClick={() =>
                setStartedAt((value) =>
                  value === null ? Date.now() - elapsed * 1000 : null,
                )
              }
            >
              {startedAt === null
                ? elapsed > 0
                  ? labels.resume
                  : labels.start
                : labels.pause}
            </button>
            <button
              className={`${styles.button} ${styles.buttonSecondary}`}
              type="button"
              onClick={() => {
                setStartedAt(null);
                setElapsed(0);
              }}
            >
              {labels.reset}
            </button>
          </div>
        </article>

        <section
          className={`${styles.card} ${styles.stack}`}
          aria-labelledby="grounding-title"
        >
          <span className={`${styles.badge} ${styles.badgeLavender}`}>
            {labels.grounding}
          </span>
          <h2
            className={styles.cardTitle}
            id="grounding-title"
          >
            {labels.grounding}
          </h2>
          <p className={styles.cardDescription}>{labels.groundingHelp}</p>
          <p className={styles.muted}>
            {groundingChecks.filter(Boolean).length}/5 {labels.complete}
          </p>
          <div className={styles.progressTrack}>
            <div
              className={styles.progressValue}
              style={{
                width: `${groundingChecks.filter(Boolean).length * 20}%`,
              }}
            />
          </div>
          <ul className={styles.list}>
            {grounding.map((item, index) => (
              <li
                className={styles.listItem}
                key={item.count}
              >
                <input
                  type="checkbox"
                  checked={groundingChecks[index]}
                  onChange={(event) =>
                    setGroundingChecks((current) =>
                      current.map((checked, currentIndex) =>
                        currentIndex === index ? event.target.checked : checked,
                      ),
                    )
                  }
                />
                <span>
                  <strong className="tabular-nums">{item.count}</strong>{' '}
                  {locale === 'ar' ? item.ar : item.en}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section
          className={`${styles.card} ${styles.stack}`}
          aria-labelledby="cbt-title"
        >
          <span className={`${styles.badge} ${styles.badgeLavender}`}>
            CBT · {locale === 'ar' ? 'تثقيفي' : 'educational'}
          </span>
          <h2
            className={styles.cardTitle}
            id="cbt-title"
          >
            {labels.cbt}
          </h2>
          <label className={styles.field}>
            {labels.thought}
            <textarea
              className={styles.textarea}
              value={automaticThought}
              onChange={(event) => {
                setAutomaticThought(event.target.value);
                setSaved(false);
              }}
            />
          </label>
          <label className={styles.field}>
            {labels.distortion}
            <select
              className={styles.select}
              value={distortion}
              onChange={(event) => {
                setDistortion(event.target.value);
                setSaved(false);
              }}
            >
              <option value="">
                {locale === 'ar' ? 'اختر اختيارياً' : 'Optional selection'}
              </option>
              {labels.patterns.map((pattern, index) => (
                <option
                  value={
                    [
                      'all-or-nothing',
                      'overgeneralizing',
                      'mind-reading',
                      'catastrophizing',
                      'other',
                    ][index]
                  }
                  key={pattern}
                >
                  {pattern}
                </option>
              ))}
            </select>
          </label>
          <label className={styles.field}>
            {labels.balanced}
            <textarea
              className={styles.textarea}
              value={balancedThought}
              onChange={(event) => {
                setBalancedThought(event.target.value);
                setSaved(false);
              }}
            />
          </label>
          <div className={styles.row}>
            <button
              className={`${styles.button} ${styles.buttonSecondary}`}
              type="button"
              onClick={prefillJournal}
            >
              {labels.prefill}
            </button>
            <button
              className={styles.button}
              type="button"
              onClick={saveJournal}
              disabled={!automaticThought.trim() && !balancedThought.trim()}
            >
              {labels.save}
            </button>
          </div>
          {saved && (
            <p
              className={styles.statusMessage}
              role="status"
            >
              {labels.saved}
            </p>
          )}
        </section>
      </section>

      <section
        className={styles.stack}
        style={{ marginTop: 24 }}
      >
        <div>
          <h2 className={styles.cardTitle}>{labels.programs}</h2>
          <p className={styles.cardDescription}>{labels.disclaimer}</p>
        </div>
        <div className={styles.programGrid}>
          {labels.programNames.map((name, index) => (
            <article
              className={`${styles.card} ${styles.stack}`}
              key={name}
            >
              <span className={styles.badge}>
                {locale === 'ar' ? '4 أسابيع · ذاتي' : '4 weeks · self-guided'}
              </span>
              <h3 className={styles.cardTitle}>{name}</h3>
              <p className={styles.cardDescription}>
                {labels.programDescriptions[index]}
              </p>
              <a
                className={styles.button}
                href={`/${locale}/care-plans`}
              >
                {locale === 'ar' ? 'عرض الخطة' : 'View program'}
              </a>
            </article>
          ))}
        </div>
      </section>

      <section
        className={styles.stack}
        style={{ marginTop: 24 }}
      >
        <div>
          <h2 className={styles.cardTitle}>{labels.chapters}</h2>
          <p className={styles.cardDescription}>{labels.disclaimer}</p>
        </div>
        <div className={styles.programGrid}>
          {cbtModules.map((module) => (
            <details
              className={`${styles.card} ${styles.stack}`}
              key={module.id}
            >
              <summary style={{ cursor: 'pointer', fontWeight: 700 }}>
                {module.title[locale]}
              </summary>
              <p className={styles.cardDescription}>
                {module.objective[locale]}
              </p>
              <ul>
                {module.activities.map((activity) => (
                  <li key={activity.en}>{activity[locale]}</li>
                ))}
              </ul>
              <small className={styles.muted}>
                {module.disclaimer[locale]}
              </small>
            </details>
          ))}
        </div>
      </section>

      <div
        className={styles.row}
        style={{ marginTop: 22 }}
      >
        <a
          className={styles.button}
          href={`/${locale}/screeners`}
        >
          {locale === 'ar' ? 'فحص العافية' : 'Wellbeing check-in'}
        </a>
        <a
          className={`${styles.button} ${styles.buttonSecondary}`}
          href={`/${locale}/profile`}
        >
          {locale === 'ar' ? 'خطة الأمان' : 'Safety plan'}
        </a>
      </div>
    </main>
  );
}

