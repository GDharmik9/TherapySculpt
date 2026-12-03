export const portalUrls = {
  patient: process.env.NEXT_PUBLIC_PATIENT_APP_URL ?? 'https://patient.therapysculpt.tech',
  clinician: process.env.NEXT_PUBLIC_CLINICIAN_APP_URL ?? 'https://clinician.therapysculpt.tech',
  admin: process.env.NEXT_PUBLIC_ADMIN_APP_URL ?? 'https://admin.therapysculpt.tech',
} as const;

export function getPortalHost(url: string): string {
  try {
    return new URL(url).host;
  } catch {
    return url;
  }
}

export const siteLinks = [
  { href: '/solutions', label: 'Solutions' },
  { href: '/science', label: 'Science' },
  { href: '/architecture', label: 'Architecture' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/demo', label: 'Demo' },
] as const;