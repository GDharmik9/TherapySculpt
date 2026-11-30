import type { ReactNode } from 'react';
import type { Metadata, Viewport } from 'next';
import {  AppHeader } from '@therapy-sculpt/ui-kit';
import '@therapy-sculpt/ui-kit/demo-shell.css';

export const metadata: Metadata = {
  title: 'TherapySculpt Clinician — Stepped-care workstation',
  description:
    'Crisis triage, comorbidity decision support, SOAP notes, and consent-gated FHIR export.',
};
export const viewport: Viewport = { width: 'device-width', initialScale: 1 };
export default async function Layout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale = lang === 'ar' ? 'ar' : 'en';
  return (
    <html
      lang={locale}
      dir={locale === 'ar' ? 'rtl' : 'ltr'}
    >
      <body style={{ margin: 0 }} suppressHydrationWarning>
        <AppHeader
          app="clinician"
          corporateUrl={process.env.NEXT_PUBLIC_CORPORATE_URL}
          locale={locale}
          patientAppUrl={process.env.NEXT_PUBLIC_PATIENT_APP_URL}
          clinicianAppUrl={process.env.NEXT_PUBLIC_CLINICIAN_APP_URL}
          adminAppUrl={process.env.NEXT_PUBLIC_ADMIN_APP_URL}
        />

        {children}
      </body>
    </html>
  );
}
