import type { ReactNode } from 'react';
import type { Metadata, Viewport } from 'next';
import { AppHeader, getCorporateUrl, getDemoAppUrls } from '@therapy-sculpt/ui-kit';
import '@therapy-sculpt/ui-kit/demo-shell.css';

export const metadata: Metadata = {
  title: 'TherapySculpt Governance — Audit and fairness',
  description:
    'SHA-256 audit-chain verification and synthetic health-equity metrics.',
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
  const urls = getDemoAppUrls();
  return (
    <html
      lang={locale}
      dir={locale === 'ar' ? 'rtl' : 'ltr'}
    >
      <body style={{ margin: 0 }} suppressHydrationWarning>
        <AppHeader
          app="admin"
          corporateUrl={getCorporateUrl(locale)}
          locale={locale}
          patientAppUrl={urls.patient}
          clinicianAppUrl={urls.clinician}
          adminAppUrl={urls.admin}
        />

        {children}
      </body>
    </html>
  );
}
