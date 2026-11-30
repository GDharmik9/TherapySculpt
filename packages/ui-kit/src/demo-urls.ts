declare const process: {
  env: Record<string, string | undefined>;
};

export interface DemoAppUrls {
  patient: string;
  clinician: string;
  admin: string;
}

export const DEFAULT_APP_URLS: DemoAppUrls = {
  patient: 'http://localhost:3000',
  clinician: 'http://localhost:3101',
  admin: 'http://localhost:3103',
};

function trimTrailingSlash(value: string): string {
  return value.replace(/\/$/, '');
}

export function getDemoAppUrls(): DemoAppUrls {
  return {
    patient: trimTrailingSlash(process.env.NEXT_PUBLIC_PATIENT_APP_URL || DEFAULT_APP_URLS.patient),
    clinician: trimTrailingSlash(process.env.NEXT_PUBLIC_CLINICIAN_APP_URL || DEFAULT_APP_URLS.clinician),
    admin: trimTrailingSlash(process.env.NEXT_PUBLIC_ADMIN_APP_URL || DEFAULT_APP_URLS.admin),
  };
}

export function getCorporateUrl(locale: 'en' | 'ar' = 'en'): string {
  return process.env.NEXT_PUBLIC_CORPORATE_URL || `${getDemoAppUrls().patient}/${locale}/corporate`;
}

export function getApiUrl(): string {
  return trimTrailingSlash(process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000');
}

export function getMobilePreviewUrl(): string {
  return process.env.NEXT_PUBLIC_MOBILE_PREVIEW_URL || '/mobile/';
}
