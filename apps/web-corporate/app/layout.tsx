import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { CorporateShell } from '@/components/layout/CorporateShell';
import '@fontsource-variable/inter';
import '@fontsource-variable/jetbrains-mono';
import './globals.css';

export const metadata: Metadata = {
  title: { default: 'TherapySculpt | Preventive Care Infrastructure', template: '%s | TherapySculpt' },
  description: 'Deterministic preventive neuro-metabolic and telemedicine infrastructure for hospitals, clinics, and patients.',
  metadataBase: new URL('https://therapysculpt.tech'),
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <html lang="en"><body><CorporateShell>{children}</CorporateShell></body></html>;
}