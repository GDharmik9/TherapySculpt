import { calculateHealthspanResilienceIndex } from '@therapy-sculpt/clinical-core';
import styles from './patient-home.module.css';

const healthspan = calculateHealthspanResilienceIndex({
  phq9Score: 8,
  gad7Score: 6,
  scoffCount: 1,
  psychometricVelocityDelta: 2,
  wearables: {
    restingHeartRate: [68, 70, 69, 71, 70, 69, 70],
    hrv: [60, 58, 62, 59, 61, 57, 60],
    sleepEfficiency: [85, 83, 84, 86, 82, 85, 84],
  },
  metabolic: { hba1c: 5.5, fastingGlucose: 95, systolicBP: 125 },
});

const copy = {
  en: {
    demoNotice: 'Synthetic demo data · deterministic wellbeing scoring',
    evaluator: 'Evaluator guide',
    navLabel: 'Patient navigation',
    home: 'Home',
    checkIn: 'Wellbeing check-in',
    calm: 'Calm Mind',
    safety: 'Safety plan',
    privacy: 'Privacy & consent',
    immediateHelp: 'Immediate help',
    heroBadge: 'BUILD 2036 · Preventive Neuro-Metabolic Care',
    headline: 'Understand your mind. Protect your healthspan for decades.',
    introduction:
      'A private place to reflect on wellbeing, explore calming tools, and review optional health signals over time—at your own pace.',
    startCheckIn: 'Start 2-Min Check-In',
    exploreTools: 'Launch Interactive Demo',
    illustrationAlt:
      'A calm seated figure surrounded by botanical leaves and gentle biometric waves',
    syntheticResult: 'Synthetic example · not personal health data',
    index: 'Preventive Healthspan Index',
    signalConfidence: 'Signal confidence',
    nonDiagnostic: 'A wellbeing screening aid, not a medical diagnosis.',
    indexScale:
      'Higher values indicate more signal load; this is not a health rating.',
    scoreTiers: {
      OPTIMAL: 'Resilience signals in the optimal range',
      MODERATE_DRIFT: 'Some signals show mild drift',
      ELEVATED_ALLOSTATIC_LOAD:
        'Some signals may benefit from discussion with a GP',
      HIGH_CLINICAL_PRIORITY:
        'Please discuss these signals with a qualified clinician',
    },
    trustTitle: 'Designed around clarity, safety, and choice',
    trust: [
      [
        'DECIDE-AI deterministic scoring',
        'Screening and healthspan calculations use explicit, testable rules.',
      ],
      [
        'Gate 2 safety precedence',
        'Acute signals immediately pause the standard check-in flow.',
      ],
      [
        'Revocable consent choices',
        'Review and change optional sharing preferences at any time.',
      ],
      [
        'Employer & insurer separation',
        'Individual wellbeing records are not available to commercial roles.',
      ],
    ],
    careTitle: 'Support that meets you where you are',
    careIntro:
      'Explore self-guided tools, screening, and routes to human support. These features support—not replace—professional care.',
    care: [
      [
        'Tier 1',
        'Daily self-care and Calm Mind tools',
        'Try breathing, grounding, and educational exercises at your own pace.',
        'Open Calm Mind',
      ],
      [
        'Tier 2',
        'Wellbeing check-in',
        'Use PHQ-9, GAD-7, or SCOFF screening to reflect on recent experiences. Results are not a diagnosis.',
        'Start a check-in',
      ],
      [
        'Tier 3',
        'Human care navigation',
        'Explore options for discussing your wellbeing with a qualified care professional.',
        'Explore care options',
      ],
      [
        'Tier 4',
        'Urgent safety support',
        'Review your safety plan and regional call options. This demo does not contact emergency services or dispatch a nurse.',
        'Open urgent support demo',
      ],
    ],
    checkInLabel: 'SCREENING & HEALTHSPAN',
    checkInTitle: 'Try the interactive check-in and camera PPG demo',
    checkInText:
      'Try the interactive PHQ-9 or GAD-7 flow. Optional demo signals are clearly identified and missing information is not guessed.',
    openWorkspace: 'Open check-in workspace',
    privacyLabel: 'PRIVACY & CHOICE',
    privacyTitle: 'You stay in control of sharing',
    privacyText:
      'Review the independent consent tiers for self-reflection, clinician support, and primary-care interoperability.',
    managePrivacy: 'Review privacy settings',
    footerBrand: 'BUILD 2036 · Preventive wellbeing and connected care.',
    footerPlatform: 'Patient platform',
    footerSafety: 'Compliance & standards',
    footerCrisis: 'Regional support numbers',
    fhirLink: 'FHIR R4 summary preview',
    crisisNumbers:
      'India: 112 · Tele-MANAS 14416 · US: 911 / 988 · UK: 999 · UAE: 999',
    plansLabel: 'TRANSPARENT CARE OPTIONS',
    plansTitle: 'Free preventive tools, with optional care pathways',
    plansText:
      'Explore the demo catalog. Listed prices are illustrative only; this project does not take payments or book consultations.',
    viewPlans: 'Explore care options',
    plansPrice: 'Illustrative demo pricing only',
    footerDisclosure:
      'Demonstration only: sample values are synthetic. Screening is not diagnosis, and this site is not an emergency service. If you are in immediate danger, contact local emergency services or a trusted person.',
  },
  ar: {
    demoNotice: 'بيانات تجريبية اصطناعية · تقييم حتمي للعافية',
    evaluator: 'دليل التقييم',
    navLabel: 'التنقل بين خدمات المريض',
    home: 'الرئيسية',
    checkIn: 'فحص العافية',
    calm: 'الهدوء الذهني',
    safety: 'خطة الأمان',
    privacy: 'الخصوصية والموافقة',
    immediateHelp: 'مساعدة فورية',
    heroBadge: 'البناء 2036 · الرعاية الوقائية العصبية والأيضية',
    headline: 'افهم ذهنك. واحمِ صحتك على المدى الطويل.',
    introduction:
      'مساحة خاصة للتأمل في العافية واستكشاف أدوات التهدئة ومراجعة المؤشرات الصحية الاختيارية بمرور الوقت، وفق وتيرتك.',
    startCheckIn: 'ابدأ فحصاً يستغرق دقيقتين',
    exploreTools: 'ابدأ العرض التفاعلي',
    illustrationAlt: 'شخص جالس بهدوء تحيط به أوراق نباتية وموجات حيوية لطيفة',
    syntheticResult: 'مثال اصطناعي · ليس بيانات صحية شخصية',
    index: 'مؤشر الصحة والعافية الوقائية',
    signalConfidence: 'موثوقية الإشارات',
    nonDiagnostic: 'أداة لفحص العافية وليست تشخيصاً طبياً.',
    indexScale:
      'تشير القيم الأعلى إلى عبء أكبر للمؤشرات؛ وهذا ليس تقييماً للصحة.',
    scoreTiers: {
      OPTIMAL: 'مؤشرات المرونة ضمن النطاق الأمثل',
      MODERATE_DRIFT: 'تُظهر بعض المؤشرات تغيراً طفيفاً',
      ELEVATED_ALLOSTATIC_LOAD:
        'قد يكون من المفيد مناقشة بعض المؤشرات مع طبيب الأسرة',
      HIGH_CLINICAL_PRIORITY:
        'يرجى مناقشة هذه المؤشرات مع مختص رعاية صحية مؤهل',
    },
    trustTitle: 'وضوح وسلامة وخيارات بيدك',
    trust: [
      ['تقييم حتمي', 'تستخدم حسابات الفحص والصحة قواعد واضحة قابلة للاختبار.'],
      [
        'أولوية السلامة',
        'توقف إشارات السلامة العاجلة خطوات الفحص المعتادة فوراً.',
      ],
      [
        'موافقة قابلة للإلغاء',
        'راجع خيارات مشاركة البيانات الاختيارية وغيّرها في أي وقت.',
      ],
      [
        'فصل بيانات أصحاب العمل',
        'لا تُتاح سجلات العافية الفردية للأدوار التجارية.',
      ],
    ],
    careTitle: 'دعم يناسب احتياجاتك',
    careIntro:
      'استكشف أدوات التوجيه الذاتي والفحص وطرق الوصول إلى الدعم البشري. تساعد هذه الميزات الرعاية المهنية ولا تحل محلها.',
    care: [
      [
        'المستوى 1',
        'العناية الذاتية وأدوات الهدوء الذهني',
        'جرّب التنفس والتأريض والتمارين التثقيفية بالوتيرة التي تناسبك.',
        'افتح أدوات الهدوء',
      ],
      [
        'المستوى 2',
        'فحص العافية',
        'استخدم فحص PHQ-9 أو GAD-7 أو SCOFF للتأمل في تجاربك الأخيرة. النتائج ليست تشخيصاً.',
        'ابدأ الفحص',
      ],
      [
        'المستوى 3',
        'التوجيه إلى الرعاية البشرية',
        'استكشف خيارات مناقشة عافيتك مع مختص رعاية مؤهل.',
        'استكشف خيارات الرعاية',
      ],
      [
        'المستوى 4',
        'دعم السلامة العاجل',
        'راجع خطة الأمان وأرقام منطقتك. هذا العرض لا يتصل بالطوارئ ولا يرسل تنبيهاً للممرضين.',
        'افتح دعم السلامة العاجل',
      ],
    ],
    checkInLabel: 'الفحص والصحة الوقائية',
    checkInTitle: 'جرّب الفحص التفاعلي ومحاكاة PPG بالكاميرا',
    checkInText:
      'جرّب خطوات فحص PHQ-9 أو GAD-7 التفاعلية. تُعرَض المؤشرات التجريبية الاختيارية بوضوح ولا تُخمّن المعلومات الناقصة.',
    openWorkspace: 'افتح مساحة الفحص',
    privacyLabel: 'الخصوصية والاختيار',
    privacyTitle: 'أنت تتحكم في مشاركة بياناتك',
    privacyText:
      'راجع مستويات الموافقة المستقلة للتأمل الذاتي ودعم المختصين والتوافق مع الرعاية الأولية.',
    managePrivacy: 'راجع إعدادات الخصوصية',
    footerBrand: 'البناء 2036 · العافية الوقائية والرعاية المتصلة.',
    footerPlatform: 'منصة المريض',
    footerSafety: 'المعايير والخصوصية',
    footerCrisis: 'أرقام الدعم الإقليمي',
    fhirLink: 'معاينة ملخص FHIR R4',
    crisisNumbers:
      'الهند: 112 · تيلي ماناس 14416 · الولايات المتحدة: 911 / 988 · المملكة المتحدة: 999 · الإمارات: 999',
    plansLabel: 'خيارات رعاية واضحة',
    plansTitle: 'أدوات وقائية مجانية ومسارات رعاية اختيارية',
    plansText:
      'استكشف كتالوج العرض التجريبي. الأسعار توضيحية فقط؛ لا تتم المدفوعات أو حجوزات الاستشارة في هذا المشروع.',
    viewPlans: 'استكشف خيارات الرعاية',
    plansPrice: 'أسعار توضيحية للعرض فقط',
    footerDisclosure:
      'للعرض التوضيحي فقط: القيم المعروضة اصطناعية. الفحص ليس تشخيصاً، وهذا الموقع ليس خدمة طوارئ. إذا كنت في خطر فوري، تواصل مع خدمات الطوارئ المحلية أو شخص تثق به.',
  },
} as const;

const tierLabels = {
  OPTIMAL: { en: 'Optimal resilience', ar: 'مرونة ضمن النطاق الأمثل' },
  MODERATE_DRIFT: { en: 'Mild signal drift', ar: 'تغير طفيف في المؤشرات' },
  ELEVATED_ALLOSTATIC_LOAD: {
    en: 'Elevated signal load',
    ar: 'ارتفاع في عبء المؤشرات',
  },
  HIGH_CLINICAL_PRIORITY: {
    en: 'Clinical discussion recommended',
    ar: 'يوصى بمناقشة الأمر مع مختص',
  },
} as const;

export default async function PatientHome({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale = lang === 'ar' ? 'ar' : 'en';
  const text = copy[locale];
  const tier = tierLabels[healthspan.neuroMetabolicRiskTier][locale];

  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <span className={styles.heroBadge}>
              <span aria-hidden="true">✦</span>
              {text.heroBadge}
            </span>
            <h1>{text.headline}</h1>
            <p className={styles.introduction}>{text.introduction}</p>
            <div className={styles.heroActions}>
              <a
                className={styles.primaryButton}
                href={`/${locale}/screeners?demo=PATIENT`}
              >
                {text.startCheckIn}
                <span aria-hidden="true">→</span>
              </a>
              <a
                className={styles.secondaryButton}
                href={`/${locale}/calm-mind`}
              >
                {text.exploreTools}
              </a>
            </div>
          </div>

          <div className={styles.illustrationCard}>
            <svg
              className={styles.illustration}
              viewBox="0 0 560 400"
              role="img"
              aria-label={text.illustrationAlt}
            >
              <path
                d="M90 220C60 120 150 40 270 55s210 85 195 190-145 130-255 110S115 300 90 220Z"
                fill="#e0f2fe"
              />
              <path
                d="M190 110c60-55 180-40 230 35s10 175-90 190-190-45-185-130c3-50 15-67 45-95Z"
                fill="#ede9fe"
                opacity=".85"
              />
              <circle
                cx="430"
                cy="105"
                r="46"
                fill="#fef3c7"
              />
              <circle
                cx="280"
                cy="200"
                r="135"
                fill="none"
                stroke="#2563eb"
                strokeDasharray="6 6"
                opacity=".35"
              />
              <circle
                cx="280"
                cy="200"
                r="102"
                fill="none"
                stroke="#10b981"
                strokeWidth="2"
                opacity=".45"
              />
              <path
                d="M135 320c0-70 30-105 60-130m210 135c0-60-25-90-50-115"
                fill="none"
                stroke="#10b981"
                strokeLinecap="round"
                strokeWidth="3"
              />
              <ellipse
                cx="162"
                cy="252"
                rx="22"
                ry="11"
                transform="rotate(-35 162 252)"
                fill="#d1fae5"
                stroke="#10b981"
              />
              <ellipse
                cx="188"
                cy="222"
                rx="18"
                ry="9"
                transform="rotate(25 188 222)"
                fill="#d1fae5"
                stroke="#10b981"
              />
              <ellipse
                cx="385"
                cy="265"
                rx="20"
                ry="10"
                transform="rotate(30 385 265)"
                fill="#d1fae5"
                stroke="#10b981"
              />
              <circle
                cx="280"
                cy="148"
                r="28"
                fill="#0f172a"
                opacity=".88"
              />
              <path
                d="M235 245c0-47 20-61 45-61s45 14 45 61l20 45c3 8-5 16-15 16H230c-10 0-18-8-15-16l20-45Z"
                fill="#2563eb"
                opacity=".9"
              />
              <path
                d="M140 342h75l17-18 18 32 18-44 18 36 16-6h118"
                fill="none"
                stroke="#10b981"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="3"
              />
            </svg>

            <article
              className={styles.scoreCard}
              aria-label={`${text.index}: ${healthspan.index} out of 100`}
            >
              <div className={styles.scoreNumber}>{healthspan.index}</div>
              <div className={styles.scoreDetails}>
                <span className={styles.scoreCaption}>
                  {text.syntheticResult}
                </span>
                <h2>
                  {text.index}:{' '}
                  <span className={styles.tabular}>
                    {healthspan.index} / 100
                  </span>
                </h2>
                <p>
                  {tier} · {text.signalConfidence}:{' '}
                  <span className={styles.tabular}>
                    {healthspan.signalConfidence}%
                  </span>
                </p>
                <small>{text.nonDiagnostic}</small>
                <small>{text.indexScale}</small>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section
        className={styles.trustSection}
        aria-labelledby="trust-title"
      >
        <div className={styles.contentWidth}>
          <h2
            className={styles.sectionTitle}
            id="trust-title"
          >
            {text.trustTitle}
          </h2>
          <div className={styles.trustGrid}>
            {text.trust.map(([title, description], index) => (
              <article
                className={styles.trustCard}
                key={title}
              >
                <span
                  className={`${styles.trustIcon} ${styles[`trustIcon${index + 1}`]}`}
                  aria-hidden="true"
                >
                  {['✓', '↗', '⌁', '◇'][index]}
                </span>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        className={styles.careSection}
        aria-labelledby="care-title"
      >
        <div className={styles.contentWidth}>
          <div className={styles.sectionIntro}>
            <h2
              className={styles.sectionTitle}
              id="care-title"
            >
              {text.careTitle}
            </h2>
            <p>{text.careIntro}</p>
          </div>
          <div className={styles.careGrid}>
            {text.care.map(([level, title, description, action], index) => (
              <a
                className={styles.careCard}
                href={`/${locale}/${['calm-mind', 'screeners', 'appointments', 'safety-lock'][index]}`}
                key={level}
              >
                <span
                  className={`${styles.careIcon} ${styles[`careIcon${index + 1}`]}`}
                  aria-hidden="true"
                >
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className={styles.careLevel}>{level}</span>
                <h3>{title}</h3>
                <p>{description}</p>
                <strong>
                  {action}
                  <span aria-hidden="true"> →</span>
                </strong>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.featureSection}>
        <article className={styles.featureCard}>
          <span className={styles.featureLabel}>{text.checkInLabel}</span>
          <h2>{text.checkInTitle}</h2>
          <p>{text.checkInText}</p>
          <a
            className={styles.primaryButton}
            href={`/${locale}/screeners?demo=PATIENT`}
          >
            {text.openWorkspace}
            <span aria-hidden="true">→</span>
          </a>
        </article>
        <article className={styles.featureCard}>
          <span className={`${styles.featureLabel} ${styles.greenLabel}`}>
            {text.plansLabel}
          </span>
          <h2>{text.plansTitle}</h2>
          <p>{text.plansText}</p>
          <a
            className={styles.secondaryButton}
            href={`/${locale}/care-plans`}
          >
            {text.viewPlans}
            <span aria-hidden="true">→</span>
          </a>
        </article>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerGrid}>
          <div className={styles.footerBrand}>
            <a
              className={styles.brand}
              href={`/${locale}`}
            >
              <span aria-hidden="true">TS</span>TherapySculpt
            </a>
            <p>{text.footerBrand}</p>
          </div>
          <div>
            <h2>{text.footerPlatform}</h2>
            <a href={`/${locale}/screeners`}>{text.checkIn}</a>
            <a href={`/${locale}/dashboard`}>{text.index}</a>
            <a href={`/${locale}/calm-mind`}>{text.calm}</a>
          </div>
          <div>
            <h2>{text.footerSafety}</h2>
            <a href={`/${locale}/profile`}>{text.safety}</a>
            <a href={`/${locale}/privacy`}>{text.privacy}</a>
            <a href={`/${locale}/dashboard`}>{text.fhirLink}</a>
          </div>
          <div>
            <h2>{text.footerCrisis}</h2>
            <p className={styles.footerNumbers}>{text.crisisNumbers}</p>
          </div>
        </div>
        <p className={styles.disclosure}>{text.footerDisclosure}</p>
      </footer>
    </main>
  );
}
