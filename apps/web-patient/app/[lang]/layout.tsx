import type { ReactNode } from 'react';
import type { Metadata, Viewport } from 'next';
import '@therapy-sculpt/ui-kit/demo-shell.css';
import '../patient-platform.css';
import { NavigationShell } from './components/platform/NavigationShell';
import { PatientPlatformProvider } from './components/platform/PatientPlatformProvider';

export const metadata: Metadata = {
  title: 'TherapySculpt — Wellbeing to connected care',
  description:
    'Deterministic wellbeing screening, preventive healthspan guidance, crisis support, and consented clinician handoff.',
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
      <body
        style={{ margin: 0 }}
        suppressHydrationWarning
      >
        <PatientPlatformProvider locale={locale}>
          <NavigationShell locale={locale} />
          {children}
        </PatientPlatformProvider>
      </body>
    </html>
  );
}
