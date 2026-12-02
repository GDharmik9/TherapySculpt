'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  calculateHealthspanResilienceIndex,
  calculateSignalConfidence,
  evaluateGate2,
  scoreGAD7,
  scorePHQ9,
  scoreSCOFF,
  type Gate2Result,
  type HealthspanResult,
} from '@therapy-sculpt/clinical-core';
import { EmergencyLockOverlay } from './crisis/EmergencyLockOverlay';
import CameraVitalsModal from './vitals/CameraVitalsModal';
import type { CameraVitalsSelection } from './vitals/CameraVitalsService';
import { usePatientPlatform } from './platform/PatientPlatformProvider';
import {
  savePatientCheckIn,
  type ScreeningInstrument,
} from './platform/patient-data';
import styles from '../patient-views.module.css';

type Answer = number | boolean | null | undefined;
type AnswerState = Record<ScreeningInstrument, Answer[]>;

const frequencyOptions = [
  {
    value: 0,
    en: 'Not at all',
    ar: 'أبداً',
    detailEn: '0 days in the past two weeks',
    detailAr: 'لم يحدث خلال الأسبوعين الماضيين',
  },
  {
    value: 1,
    en: 'Several days',
    ar: 'Several days',
    detailEn: '1–6 days in the past two weeks',
    detailAr: 'من يوم إلى 6 أيام خلال الأسبوعين الماضيين',
  },
  {
    value: 2,
    en: 'More than half the days',
    ar: 'أكثر من نصف الأيام',
    detailEn: '7–11 days in the past two weeks',
    detailAr: 'من 7 إلى 11 يوماً خلال الأسبوعين الماضيين',
  },
  {
    value: 3,
    en: 'Nearly every day',
    ar: 'كل يوم تقريباً',
    detailEn: '12–14 days in the past two weeks',
    detailAr: 'من 12 إلى 14 يوماً خلال الأسبوعين الماضيين',
  },
];

const questions: Record<
  ScreeningInstrument,
  readonly (readonly [string, string])[]
> = {
  'PHQ-9': [
    [
      'Little interest or pleasure in doing things',
      'قلة الاهتمام أو المتعة في القيام بالأشياء',
    ],
    [
      'Feeling down, depressed, or hopeless',
      'الشعور بالحزن أو الاكتئاب أو اليأس',
    ],
    [
      'Trouble sleeping or sleeping too much',
      'صعوبة النوم أو النوم أكثر من اللازم',
    ],
    ['Feeling tired or having little energy', 'الشعور بالتعب أو قلة الطاقة'],
    ['Poor appetite or overeating', 'ضعف الشهية أو الإفراط في الأكل'],
    ['Feeling bad about yourself', 'الشعور بالسوء تجاه نفسك'],
    ['Trouble concentrating', 'صعوبة التركيز'],
    [
      'Moving or speaking slowly, or feeling restless',
      'بطء الحركة أو الكلام أو الشعور بالتململ',
    ],
    [
      'Thoughts that you would be better off dead or of hurting yourself',
      'أفكار بأنك أفضل حالاً ميتاً أو بإيذاء نفسك',
    ],
  ],
  'GAD-7': [
    ['Feeling nervous, anxious, or on edge', 'الشعور بالتوتر أو القلق'],
    [
      'Not being able to stop or control worrying',
      'عدم القدرة على إيقاف القلق أو التحكم به',
    ],
    [
      'Worrying too much about different things',
      'القلق المفرط بشأن أمور مختلفة',
    ],
    ['Trouble relaxing', 'صعوبة الاسترخاء'],
    [
      'Being so restless it is hard to sit still',
      'التململ الشديد وصعوبة الجلوس بهدوء',
    ],
    ['Becoming easily annoyed or irritable', 'سهولة الانزعاج أو سرعة الغضب'],
    [
      'Feeling afraid as if something awful might happen',
      'الشعور بالخوف من حدوث أمر سيئ',
    ],
  ],
  SCOFF: [
    [
      'Do you make yourself sick because you feel uncomfortably full?',
      'هل تتعمد التقيؤ لأنك تشعر بالامتلاء المزعج؟',
    ],
    [
      'Do you worry you have lost control over how much you eat?',
      'هل تقلق من فقدان السيطرة على كمية الطعام التي تتناولها؟',
    ],
    [
      'Have you recently lost more than 6 kg in a 3-month period?',
      'هل فقدت مؤخراً أكثر من 6 كغ خلال ثلاثة أشهر؟',
    ],
    [
      'Do you believe yourself to be fat when others say you are too thin?',
      'هل ترى نفسك بديناً عندما يقول الآخرون إنك نحيف جداً؟',
    ],
    [
      'Would you say that food dominates your life?',
      'هل تقول إن الطعام يسيطر على حياتك؟',
    ],
  ],
};

const demoHealthspan = calculateHealthspanResilienceIndex({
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

const demoWeek = {
  restingHeartRate: [68, 70, 69, 71, 70, 69, 70],
  hrv: [60, 58, 62, 59, 61, 57, 60],
  sleepEfficiency: [85, 83, 84, 86, 82, 85, 84],
};

const text = {
  en: {
    title: 'Interactive Self-Screening & Biometric Check-In',
    subtitle:
      'Deterministic screening with clearly labeled synthetic healthspan and vitals examples.',
    localBadge: 'Local-first · answers stay in this browser',
    instruments: {
      'PHQ-9': 'PHQ-9 Depression',
      'GAD-7': 'GAD-7 Anxiety',
      SCOFF: 'SCOFF',
    },
    progress: 'Question',
    of: 'of',
    choose: 'Choose one response',
    prefer: 'Prefer not to answer',
    previous: 'Back',
    next: 'Next',
    finish: 'Review results',
    timeFrame: 'Over the last two weeks',
    noticeTitle: 'Non-diagnostic notice',
    notice:
      'This check-in supports reflection and discussion. It does not diagnose a condition or replace a qualified professional.',
    healthspan: 'Healthspan & resilience',
    confidence: 'Signal confidence',
    demoOnly: 'Synthetic example · not personal health data',
    noResult:
      'Complete a check-in or update the optional context to calculate a local demo estimate.',
    indexScale:
      'Higher index values indicate more signal load. This is not a health rating.',
    whatMeans: 'What this may mean',
    whatNot: 'What this does not mean',
    completion: 'Answer completeness',
    optional: 'Optional metabolic context',
    hba1c: 'HbA1c (%)',
    glucose: 'Fasting glucose (mg/dL)',
    bp: 'Systolic BP (mmHg)',
    update: 'Update Healthspan Index',
    vitals: 'Zero-hardware vitals demo',
    simulated:
      'Simulated values only—no camera frames or real measurements are captured.',
    simulate: 'Simulate 30-second camera PPG',
    load: 'Load synthetic 7-day dataset',
    hrv: 'HRV',
    rhr: 'Resting HR',
    sleep: 'Sleep efficiency',
    sample: 'Sample',
    freeText: 'Optional note (kept in this browser)',
    urgent:
      'If you feel in immediate danger, contact your local emergency services or a trusted person.',
    missing: 'Prefer-not-to-answer responses are not scored or imputed.',
  },
  ar: {
    title: 'الفحص الذاتي التفاعلي والاطمئنان الحيوي',
    subtitle: 'فحص حتمي مع أمثلة اصطناعية واضحة للصحة والعلامات الحيوية.',
    localBadge: 'محلي أولاً · تبقى الإجابات في هذا المتصفح',
    instruments: {
      'PHQ-9': 'PHQ-9 الاكتئاب',
      'GAD-7': 'GAD-7 القلق',
      SCOFF: 'SCOFF',
    },
    progress: 'السؤال',
    of: 'من',
    choose: 'اختر إجابة واحدة',
    prefer: 'أفضل عدم الإجابة',
    previous: 'السابق',
    next: 'التالي',
    finish: 'مراجعة النتائج',
    timeFrame: 'خلال الأسبوعين الماضيين',
    noticeTitle: 'تنويه: هذه الأداة ليست تشخيصاً',
    notice:
      'يساعدك هذا الفحص على التأمل ومناقشة العافية. ولا يشخّص حالة أو يحل محل مختص مؤهل.',
    healthspan: 'الصحة والمرونة',
    confidence: 'موثوقية الإشارات',
    demoOnly: 'مثال اصطناعي · ليس بيانات صحية شخصية',
    noResult: 'أكمل الفحص أو حدّث السياق الاختياري لحساب تقدير تجريبي محلي.',
    indexScale:
      'تشير القيم الأعلى إلى عبء أكبر للمؤشرات. وهذا ليس تقييماً للصحة.',
    whatMeans: 'ما الذي قد تعنيه النتيجة؟',
    whatNot: 'ما الذي لا تعنيه؟',
    completion: 'اكتمال الإجابات',
    optional: 'سياق أيضي اختياري',
    hba1c: 'HbA1c (%)',
    glucose: 'الجلوكوز الصائم (mg/dL)',
    bp: 'ضغط الدم الانقباضي (mmHg)',
    update: 'تحديث مؤشر الصحة',
    vitals: 'عرض توضيحي للعلامات الحيوية دون أجهزة',
    simulated: 'قيم محاكاة فقط — لا تُلتقط صور الكاميرا ولا قياسات حقيقية.',
    simulate: 'محاكاة PPG بالكاميرا لمدة 30 ثانية',
    load: 'تحميل بيانات اصطناعية لسبعة أيام',
    hrv: 'HRV',
    rhr: 'نبض الراحة',
    sleep: 'كفاءة النوم',
    sample: 'عينة',
    freeText: 'ملاحظة اختيارية (تبقى في هذا المتصفح)',
    urgent:
      'إذا كنت في خطر فوري، تواصل مع خدمات الطوارئ المحلية أو شخص تثق به.',
    missing: 'لا تُسجّل إجابات «أفضل عدم الإجابة» ولا تُخمّن.',
  },
} as const;

type ScreenerResult = {
  phq: ReturnType<typeof scorePHQ9>;
  gad: ReturnType<typeof scoreGAD7>;
  scoff: ReturnType<typeof scoreSCOFF>;
  healthspan: HealthspanResult;
  answerConfidence: number;
  answered: number;
  total: number;
};

export function InteractiveScreener({ locale }: { locale: 'en' | 'ar' }) {
  const { region } = usePatientPlatform();
  const [instrument, setInstrument] = useState<ScreeningInstrument>('PHQ-9');
  const [answers, setAnswers] = useState<AnswerState>({
    'PHQ-9': Array(9).fill(undefined),
    'GAD-7': Array(7).fill(undefined),
    SCOFF: Array(5).fill(undefined),
  });
  const [current, setCurrent] = useState(0);
  const [result, setResult] = useState<ScreenerResult | null>(null);
  const [crisisGate, setCrisisGate] = useState<Gate2Result | null>(null);
  const [showVitals, setShowVitals] = useState(false);
  const [demoVitals, setDemoVitals] = useState<CameraVitalsSelection | null>(null);
  const [syntheticWeekLoaded, setSyntheticWeekLoaded] = useState(false);
  const [hba1c, setHba1c] = useState('');
  const [fastingGlucose, setFastingGlucose] = useState('');
  const [systolicBP, setSystolicBP] = useState('');
  const [freeText, setFreeText] = useState('');
  const isArabic = locale === 'ar';
  const labels = text[locale];
  const items = questions[instrument];
  const instrumentAnswers = answers[instrument];
  const answer = instrumentAnswers[current];
  const progress = Math.round(((current + 1) / items.length) * 100);
  const demoValues = demoVitals ?? {
    pulseBPM: 66,
    hrvRMSSD: 58,
    restingHeartRate: 66,
    sleepEfficiency: 89,
    signalQuality: 0.92,
  };

  useEffect(() => {
    if (!crisisGate?.criticalFlag) return;
    setCrisisGate(
      evaluateGate2({
        phq9Question9:
          typeof answers['PHQ-9'][8] === 'number'
            ? (answers['PHQ-9'][8] as number)
            : 0,
        freeText,
        regionCode: region,
      }),
    );
  }, [region]);

  function chooseInstrument(next: ScreeningInstrument) {
    setInstrument(next);
    setCurrent(0);
    setResult(null);
    setCrisisGate(null);
  }

  function answerQuestion(value: Answer) {
    setAnswers((previous) => ({
      ...previous,
      [instrument]: previous[instrument].map((item, index) =>
        index === current ? value : item,
      ),
    }));
    if (instrument === 'PHQ-9' && current === 8) {
      const gate = evaluateGate2({
        phq9Question9: typeof value === 'number' ? value : 0,
        freeText,
        regionCode: region,
      });
      if (gate.criticalFlag) setCrisisGate(gate);
    }
  }

  function parseMetric(value: string): number | undefined {
    if (value.trim() === '') return undefined;
    const parsed = Number(value);
    return Number.isFinite(parsed) && parsed >= 0 ? parsed : undefined;
  }

  function acceptDemoVitals(vitals: CameraVitalsSelection) {
    setDemoVitals(vitals);
    setShowVitals(false);
  }

  function loadSevenDayDemoDataset() {
    setDemoVitals({
      pulseBPM: 70,
      hrvRMSSD: 58,
      restingHeartRate: 70,
      sleepEfficiency: 84,
      signalQuality: 0.92,
    });
    setSyntheticWeekLoaded(true);
  }

  function calculateResult() {
    const phqAnswers = answers['PHQ-9'].map((value) =>
      typeof value === 'number' ? value : undefined,
    );
    const gadAnswers = answers['GAD-7'].map((value) =>
      typeof value === 'number' ? value : undefined,
    );
    const scoffAnswers = answers.SCOFF.map((value) =>
      typeof value === 'boolean' ? value : undefined,
    );
    const phq = scorePHQ9(phqAnswers);
    const gad = scoreGAD7(gadAnswers);
    const scoff = scoreSCOFF(scoffAnswers);
    const selectedAnswers = answers[instrument];
    const answered = selectedAnswers.filter(
      (value) => typeof value === 'number' || typeof value === 'boolean',
    ).length;
    const completeness = calculateSignalConfidence({
      answeredItems: answered,
      totalItems: items.length,
    });
    const metabolic =
      hba1c || fastingGlucose || systolicBP
        ? {
            hba1c: parseMetric(hba1c),
            fastingGlucose: parseMetric(fastingGlucose),
            systolicBP: parseMetric(systolicBP),
          }
        : undefined;
    const healthspan = calculateHealthspanResilienceIndex({
      phq9Score: phq.rawScore,
      gad7Score: gad.rawScore,
      scoffCount: scoff.rawScore,
      psychometricVelocityDelta: 0,
      metabolic,
      wearables: syntheticWeekLoaded ? demoWeek : undefined,
    });
    const nextResult = {
      phq,
      gad,
      scoff,
      healthspan,
      answerConfidence: completeness.score,
      answered,
      total: items.length,
    };
    setResult(nextResult);
    savePatientCheckIn({
      instrument,
      phq9Score: phq.rawScore,
      gad7Score: gad.rawScore,
      scoffScore: scoff.rawScore,
      phq9Question9: typeof phqAnswers[8] === 'number' ? phqAnswers[8] : 0,
      answeredItems: answered,
      totalItems: items.length,
      healthspanIndex: healthspan.index,
      healthspanRiskTier: healthspan.neuroMetabolicRiskTier,
      signalConfidence: healthspan.signalConfidence,
      restingHeartRate: syntheticWeekLoaded
        ? demoValues.restingHeartRate
        : undefined,
      hrv: syntheticWeekLoaded ? demoValues.hrvRMSSD : undefined,
      sleepEfficiency: syntheticWeekLoaded
        ? demoValues.sleepEfficiency
        : undefined,
      hba1c: metabolic?.hba1c,
      fastingGlucose: metabolic?.fastingGlucose,
      systolicBP: metabolic?.systolicBP,
      recordedAt: new Date().toISOString(),
    });
    return nextResult;
  }

  const currentQuestion = items[current] ?? items[0]!;
  const currentQuestionText = isArabic
    ? currentQuestion[1]
    : currentQuestion[0];
  const healthspan = result?.healthspan ?? demoHealthspan;
  const score = result
    ? result[
        instrument === 'PHQ-9'
          ? 'phq'
          : instrument === 'GAD-7'
            ? 'gad'
            : 'scoff'
      ].rawScore
    : undefined;
  const scoreMax =
    instrument === 'PHQ-9' ? 27 : instrument === 'GAD-7' ? 21 : 5;
  const showHealthspan = Boolean(result);

  function continueFlow() {
    if (answer === undefined) return;
    if (current < items.length - 1) setCurrent((value) => value + 1);
    else calculateResult();
  }

  function handleFreeText(value: string) {
    setFreeText(value);
    const gate = evaluateGate2({
      freeText: value,
      phq9Question9:
        typeof answers['PHQ-9'][8] === 'number'
          ? (answers['PHQ-9'][8] as number)
          : 0,
      regionCode: region,
    });
    if (gate.criticalFlag) setCrisisGate(gate);
  }

  return (
    <main className={styles.page}>
      <header className={styles.pageHeading}>
        <div>
          <h1>{labels.title}</h1>
          <p>{labels.subtitle}</p>
        </div>
        <span className={`${styles.badge} ${styles.badgeGreen}`}>
          {labels.localBadge}
        </span>
      </header>

      <div className={styles.twoColumn}>
        <section
          className={`${styles.card} ${styles.stack}`}
          aria-label={labels.title}
        >
          <div
            className={styles.tabs}
            role="tablist"
            aria-label={isArabic ? 'أدوات الفحص' : 'Screening tools'}
          >
            {(['PHQ-9', 'GAD-7', 'SCOFF'] as const).map((tool) => (
              <button
                className={`${styles.tab} ${instrument === tool ? styles.tabActive : ''}`}
                role="tab"
                aria-selected={instrument === tool}
                type="button"
                key={tool}
                onClick={() => chooseInstrument(tool)}
              >
                {labels.instruments[tool]}
              </button>
            ))}
          </div>

          <div className={styles.stack}>
            <div className={styles.row + ' ' + styles.between}>
              <span className={styles.muted}>
                {labels.progress} {current + 1} {labels.of} {items.length} ·{' '}
                {instrument}
              </span>
              <span className={`${styles.muted} tabular-nums`}>
                {progress}%
              </span>
            </div>
            <div
              className={styles.progressTrack}
              role="progressbar"
              aria-label={`${progress}%`}
              aria-valuenow={progress}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                className={styles.progressValue}
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <section
            className={styles.questionCard}
            aria-live="polite"
          >
            <p className={styles.muted}>
              {instrument === 'SCOFF'
                ? isArabic
                  ? 'أجب بنعم أو لا عن كل عبارة.'
                  : 'Answer yes or no for each statement.'
                : `${labels.timeFrame}:`}
            </p>
            <h2>{currentQuestionText}</h2>
            <p className={styles.muted}>{labels.choose}</p>
            <div
              className={styles.answerList}
              role="radiogroup"
              aria-label={labels.choose}
            >
              {instrument === 'SCOFF' ? (
                <>
                  {[true, false].map((value) => (
                    <label
                      className={`${styles.answerOption} ${answer === value ? styles.answerSelected : ''}`}
                      key={String(value)}
                    >
                      <input
                        type="radio"
                        name={`answer-${instrument}-${current}`}
                        checked={answer === value}
                        onChange={() => answerQuestion(value)}
                      />
                      <span>
                        {value
                          ? isArabic
                            ? 'نعم'
                            : 'Yes'
                          : isArabic
                            ? 'لا'
                            : 'No'}
                      </span>
                    </label>
                  ))}
                  <label
                    className={`${styles.answerOption} ${answer === null ? styles.answerSelected : ''}`}
                  >
                    <input
                      type="radio"
                      name={`answer-${instrument}-${current}`}
                      checked={answer === null}
                      onChange={() => answerQuestion(null)}
                    />
                    <span>{labels.prefer}</span>
                  </label>
                </>
              ) : (
                <>
                  {frequencyOptions.map((option) => (
                    <label
                      className={`${styles.answerOption} ${answer === option.value ? styles.answerSelected : ''}`}
                      key={option.value}
                    >
                      <input
                        type="radio"
                        name={`answer-${instrument}-${current}`}
                        checked={answer === option.value}
                        onChange={() => answerQuestion(option.value)}
                      />
                      <span>
                        <strong>{isArabic ? option.ar : option.en}</strong>
                        <small
                          className={styles.muted}
                          style={{ display: 'block', marginTop: 3 }}
                        >
                          {isArabic ? option.detailAr : option.detailEn}
                        </small>
                      </span>
                    </label>
                  ))}
                  <label
                    className={`${styles.answerOption} ${answer === null ? styles.answerSelected : ''}`}
                  >
                    <input
                      type="radio"
                      name={`answer-${instrument}-${current}`}
                      checked={answer === null}
                      onChange={() => answerQuestion(null)}
                    />
                    <span>
                      <strong>{labels.prefer}</strong>
                      <small
                        className={styles.muted}
                        style={{ display: 'block', marginTop: 3 }}
                      >
                        {labels.missing}
                      </small>
                    </span>
                  </label>
                </>
              )}
            </div>
            <div
              className={`${styles.row} ${styles.between}`}
              style={{ marginTop: 18 }}
            >
              <button
                className={`${styles.button} ${styles.buttonSecondary}`}
                type="button"
                disabled={current === 0}
                onClick={() => setCurrent((value) => Math.max(0, value - 1))}
              >
                {labels.previous}
              </button>
              <button
                className={styles.button}
                type="button"
                disabled={answer === undefined}
                onClick={continueFlow}
              >
                {current === items.length - 1 ? labels.finish : labels.next}
              </button>
            </div>
          </section>

          <label
            className={styles.field}
            htmlFor="screening-note"
          >
            {labels.freeText}
            <textarea
              className={styles.textarea}
              id="screening-note"
              value={freeText}
              onChange={(event) => handleFreeText(event.target.value)}
              maxLength={2000}
            />
          </label>

          <div className={styles.notice}>
            <strong>{labels.noticeTitle}:</strong> {labels.notice}{' '}
            {labels.urgent}
          </div>
          {result && (
            <section
              className={styles.stack}
              aria-labelledby="result-title"
            >
              <h2
                className={styles.cardTitle}
                id="result-title"
              >
                {labels.whatMeans}
              </h2>
              <div className={styles.resultGrid}>
                <article className={styles.resultTile}>
                  <h3>
                    {instrument} · {labels.whatMeans}
                  </h3>
                  <strong className="tabular-nums">
                    {score ?? '—'} / {scoreMax}
                  </strong>
                  <p>
                    {instrument === 'PHQ-9'
                      ? result.phq.nonDiagnostic.means
                      : instrument === 'GAD-7'
                        ? result.gad.nonDiagnostic.means
                        : result.scoff.nonDiagnostic.means}
                  </p>
                </article>
                <article className={styles.resultTile}>
                  <h3>{labels.whatNot}</h3>
                  <p>
                    {instrument === 'PHQ-9'
                      ? result.phq.nonDiagnostic.doesNotMean
                      : instrument === 'GAD-7'
                        ? result.gad.nonDiagnostic.doesNotMean
                        : result.scoff.nonDiagnostic.doesNotMean}
                  </p>
                  <p>
                    {labels.completion}: {result.answered}/{result.total}
                  </p>
                </article>
              </div>
            </section>
          )}
        </section>

        <aside className={styles.stack}>
          <section
            className={`${styles.card} ${styles.stack}`}
            aria-labelledby="healthspan-title"
          >
            <div className={`${styles.row} ${styles.between}`}>
              <h2
                className={styles.cardTitle}
                id="healthspan-title"
              >
                {labels.healthspan}
              </h2>
              <span className={`${styles.badge} ${styles.badgeGreen}`}>
                {labels.confidence} {healthspan.signalConfidence}%
              </span>
            </div>
            <span className={styles.muted}>{labels.demoOnly}</span>
            <div className={styles.gauge}>
              <svg
                className={styles.gaugeRing}
                viewBox="0 0 100 100"
                role="img"
                aria-label={`${healthspan.index} / 100`}
              >
                <circle
                  cx="50"
                  cy="50"
                  r="42"
                  fill="none"
                  stroke="#f1f5f9"
                  strokeWidth="9"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="42"
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="9"
                  strokeLinecap="round"
                  strokeDasharray={`${(263.9 * healthspan.index) / 100} 263.9`}
                  transform="rotate(-90 50 50)"
                />
                <text
                  x="50"
                  y="55"
                  textAnchor="middle"
                  fill="#0f172a"
                  fontSize="20"
                  fontWeight="700"
                >
                  {healthspan.index}
                </text>
              </svg>
              <div className={styles.gaugeCopy}>
                <strong className="tabular-nums">
                  {healthspan.index} / 100
                </strong>
                <p>{result ? labels.indexScale : labels.noResult}</p>
              </div>
            </div>
            {result && (
              <p className={styles.muted}>
                {result.healthspan.neuroMetabolicRiskTier.replaceAll('_', ' ')}{' '}
                · {labels.completion}: {result.answerConfidence}%
              </p>
            )}
            <details>
              <summary className={styles.cardTitle}>{labels.optional}</summary>
              <div
                className={styles.stack}
                style={{ marginTop: 14 }}
              >
                <label className={styles.field}>
                  {labels.hba1c}
                  <input
                    className={styles.input}
                    type="number"
                    min="0"
                    step="0.1"
                    value={hba1c}
                    onChange={(event) => setHba1c(event.target.value)}
                  />
                </label>
                <label className={styles.field}>
                  {labels.glucose}
                  <input
                    className={styles.input}
                    type="number"
                    min="0"
                    value={fastingGlucose}
                    onChange={(event) => setFastingGlucose(event.target.value)}
                  />
                </label>
                <label className={styles.field}>
                  {labels.bp}
                  <input
                    className={styles.input}
                    type="number"
                    min="0"
                    value={systolicBP}
                    onChange={(event) => setSystolicBP(event.target.value)}
                  />
                </label>
                <button
                  className={styles.button}
                  type="button"
                  onClick={calculateResult}
                >
                  {labels.update}
                </button>
              </div>
            </details>
          </section>

          <section
            className={`${styles.card} ${styles.stack}`}
            aria-labelledby="vitals-title"
          >
            <div className={`${styles.row} ${styles.between}`}>
              <h2
                className={styles.cardTitle}
                id="vitals-title"
              >
                {labels.vitals}
              </h2>
              <span className={styles.badgeLavender}>PPG · demo</span>
            </div>
            <p className={styles.muted}>{labels.simulated}</p>
            <div className={styles.metricGrid}>
              <div className={styles.metric}>
                <div className={styles.metricLabel}>{labels.hrv}</div>
                <div className={styles.metricValue}>
                  {demoValues.hrvRMSSD} ms
                </div>
              </div>
              <div className={styles.metric}>
                <div className={styles.metricLabel}>{labels.rhr}</div>
                <div className={styles.metricValue}>
                  {demoValues.restingHeartRate} bpm
                </div>
              </div>
              <div className={styles.metric}>
                <div className={styles.metricLabel}>{labels.sleep}</div>
                <div className={styles.metricValue}>
                  {demoValues.sleepEfficiency}%
                </div>
              </div>
            </div>
            <p className={styles.muted}>
              {labels.sample} SQI: {Math.round(demoValues.signalQuality * 100)}%
            </p>
            <button
              className={styles.button}
              type="button"
              onClick={() => setShowVitals(true)}
            >
              {labels.simulate}
            </button>
            <button
              className={`${styles.button} ${styles.buttonSecondary}`}
              type="button"
              onClick={loadSevenDayDemoDataset}
            >
              {labels.load}
            </button>
          </section>
        </aside>
      </div>
      {showVitals && (
        <CameraVitalsModal
          locale={locale}
          onClose={() => setShowVitals(false)}
          onSelect={acceptDemoVitals}
        />
      )}
      {crisisGate?.criticalFlag && (
        <EmergencyLockOverlay
          locale={locale}
          gate={crisisGate}
        />
      )}
    </main>
  );
}
