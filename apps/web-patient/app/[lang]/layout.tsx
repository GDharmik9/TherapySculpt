import type { ReactNode } from 'react';
import type { Metadata, Viewport } from 'next';
import { DemoPersonaSwitcher } from '@therapy-sculpt/ui-kit';
import '@therapy-sculpt/ui-kit/demo-shell.css';

export const metadata: Metadata = { title: 'TherapySculpt — Wellbeing to connected care', description: 'Deterministic wellbeing screening, preventive healthspan guidance, crisis support, and consented clinician handoff.' };
export const viewport: Viewport = { width: 'device-width', initialScale: 1 };
export default async function Layout({ children, params }: { children: ReactNode; params: Promise<{ lang: string }> }) { const { lang } = await params; const locale = lang === 'ar' ? 'ar' : 'en'; return <html lang={locale} dir={locale === 'ar' ? 'rtl' : 'ltr'}><body style={{ margin: 0 }}><DemoPersonaSwitcher locale={locale} crossAppLinks={process.env.NEXT_PUBLIC_DEMO_CROSS_APP_LINKS === 'true'} patientAppUrl={process.env.NEXT_PUBLIC_PATIENT_APP_URL} />{children}</body></html>; }
