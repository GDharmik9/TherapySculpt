import styles from '../patient-views.module.css';

export default async function Appointments({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale = lang === 'ar' ? 'ar' : 'en';
  const isArabic = locale === 'ar';
  return (
    <main className={styles.page}>
      <header className={styles.pageHeading}>
        <div>
          <h1>{isArabic ? 'خيارات الرعاية البشرية' : 'Human care options'}</h1>
          <p>
            {isArabic
              ? 'تعرف على مسارات الرعاية التي يمكن مناقشتها مع مختص مؤهل.'
              : 'Explore care pathways to discuss with a qualified professional.'}
          </p>
        </div>
      </header>
      <section className={`${styles.card} ${styles.stack}`}>
        <span className={styles.badge}>
          {isArabic
            ? 'لا يوجد حجز مباشر في العرض'
            : 'No direct booking in this demo'}
        </span>
        <h2 className={styles.cardTitle}>
          {isArabic
            ? 'تحدث مع مختص رعاية مؤهل'
            : 'Discuss care with a qualified professional'}
        </h2>
        <p className={styles.cardDescription}>
          {isArabic
            ? 'هذه الصفحة معلوماتية فقط. لا تتوفر استشارات بالفيديو أو مواعيد مباشرة أو إحالة تلقائية.'
            : 'This page is informational only. Video consultations, direct appointments, and automatic referrals are not available here.'}
        </p>
        <div className={styles.row}>
          <a
            className={styles.button}
            href={`/${locale}/profile`}
          >
            {isArabic ? 'راجع خطة الأمان' : 'Review your safety plan'}
          </a>
          <a
            className={`${styles.button} ${styles.buttonSecondary}`}
            href={`/${locale}/privacy`}
          >
            {isArabic ? 'راجع الموافقة والخصوصية' : 'Review consent & privacy'}
          </a>
        </div>
      </section>
    </main>
  );
}
