import { getDemoAppUrls } from '@therapy-sculpt/ui-kit';

const urls = getDemoAppUrls();

export const portalUrls = {
  patient: urls.patient,
  clinician: urls.clinician,
  admin: urls.admin,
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