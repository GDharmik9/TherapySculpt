'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { usePatientPlatform } from '../components/platform/PatientPlatformProvider';
import styles from '../patient-views.module.css';

export default function SafetyLockPage() {
  const { openSafetyDemo } = usePatientPlatform();
  const params = useParams<{ lang: string }>();
  const isArabic = params.lang === 'ar';
  const [opened, setOpened] = useState(false);

  useEffect(() => {
    openSafetyDemo();
    setOpened(true);
  }, [openSafetyDemo]);

  return (
    <main className={styles.page}>
      <section className={`${styles.card} ${styles.stack}`}>
        <h1 className={styles.cardTitle}>{isArabic ? 'عرض توضيحي لقفل السلامة Gate 2' : 'Gate 2 safety demo'}</h1>
        <p className={styles.cardDescription}>{isArabic ? 'تظهر واجهة السلامة الإقليمية تلقائياً. لا يرسل العرض إشعاراً لممرض أو رسالة.' : 'The regional safety overlay opens automatically. It does not notify a nurse or send a message from this demo.'}</p>
        {!opened && <button className={styles.button} type="button" onClick={openSafetyDemo}>{isArabic ? 'افتح واجهة السلامة' : 'Open safety overlay'}</button>}
      </section>
    </main>
  );
}