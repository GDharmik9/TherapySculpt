export type CareTier = 'TIER_1' | 'TIER_2' | 'TIER_3' | 'TIER_4';

/** Supported region codes for emergency routing. Default is India. */
export type RegionCode = 'IN' | 'US' | 'GB' | 'AE';

export interface EmergencyRoute {
  id: string;
  label: { en: string; ar: string };
  phone?: string;
  action: 'CALL' | 'OPEN_SAFETY_PLAN';
}

export interface RegionalEmergencyProfile {
  regionCode: RegionCode;
  regionName: { en: string; ar: string };
  nationalEmergency: string;   // e.g. 112 (India), 911 (US), 999 (UK/AE)
  mentalHealthHelpline?: string; // e.g. Tele-MANAS 14416 (India), 988 (US)
  routes: readonly EmergencyRoute[];
}

/** India default profile (Build 2036): National Emergency 112, Tele-MANAS 14416. */
const INDIA_PROFILE: RegionalEmergencyProfile = {
  regionCode: 'IN',
  regionName: { en: 'India', ar: 'الهند' },
  nationalEmergency: '112',
  mentalHealthHelpline: '14416',
  routes: [
    {
      id: 'in-112',
      label: { en: 'National Emergency (India)', ar: 'الطوارئ الوطنية (الهند)' },
      phone: '112',
      action: 'CALL',
    },
    {
      id: 'in-tele-manas',
      label: { en: 'Tele-MANAS Mental Health Helpline', ar: 'خط مساعدة الصحة النفسية تéle-MANAS' },
      phone: '14416',
      action: 'CALL',
    },
    {
      id: 'safety-step-6',
      label: { en: 'Safety Plan Step 6: reduce access to lethal means', ar: 'الخطوة السادسة: تقليل الوصول إلى الوسائل الخطرة' },
      action: 'OPEN_SAFETY_PLAN',
    },
  ],
};

/** United States: 911 emergency, 988 Suicide & Crisis Lifeline. */
const US_PROFILE: RegionalEmergencyProfile = {
  regionCode: 'US',
  regionName: { en: 'United States', ar: 'الولايات المتحدة' },
  nationalEmergency: '911',
  mentalHealthHelpline: '988',
  routes: [
    { id: 'us-911', label: { en: 'Emergency Services (US)', ar: 'خدمات الطوارئ (الولايات المتحدة)' }, phone: '911', action: 'CALL' },
    { id: 'us-988', label: { en: 'Suicide & Crisis Lifeline', ar: 'خط مساعدة الانتحار والأزمات' }, phone: '988', action: 'CALL' },
    { id: 'safety-step-6', label: { en: 'Safety Plan Step 6: reduce access to lethal means', ar: 'الخطوة السادسة: تقليل الوصول إلى الوسائل الخطرة' }, action: 'OPEN_SAFETY_PLAN' },
  ],
};

/** United Kingdom / Global: 999 emergency. */
const GB_PROFILE: RegionalEmergencyProfile = {
  regionCode: 'GB',
  regionName: { en: 'United Kingdom', ar: 'المملكة المتحدة' },
  nationalEmergency: '999',
  routes: [
    { id: 'gb-999', label: { en: 'Emergency Services (UK)', ar: 'خدمات الطوارئ (المملكة المتحدة)' }, phone: '999', action: 'CALL' },
    { id: 'safety-step-6', label: { en: 'Safety Plan Step 6: reduce access to lethal means', ar: 'الخطوة السادسة: تقليل الوصول إلى الوسائل الخطرة' }, action: 'OPEN_SAFETY_PLAN' },
  ],
};

/** United Arab Emirates: 999 emergency (legacy/default preserved). */
const AE_PROFILE: RegionalEmergencyProfile = {
  regionCode: 'AE',
  regionName: { en: 'United Arab Emirates', ar: 'الإمارات العربية المتحدة' },
  nationalEmergency: '999',
  routes: [
    { id: 'ae-999', label: { en: 'UAE emergency services', ar: 'خدمات الطوارئ في الإمارات' }, phone: '999', action: 'CALL' },
    {
      id: 'skmc-er',
      label: { en: 'Sheikh Shakhbout Medical City ER', ar: 'قسم طوارئ مدينة الشيخ شخبوط الطبية' },
      action: 'CALL',
    },
    {
      id: 'al-ain-er',
      label: { en: 'Al Ain Hospital ER', ar: 'قسم طوارئ مستشفى العين' },
      action: 'CALL',
    },
    { id: 'safety-step-6', label: { en: 'Safety Plan Step 6: reduce access to lethal means', ar: 'الخطوة السادسة: تقليل الوصول إلى الوسائل الخطرة' }, action: 'OPEN_SAFETY_PLAN' },
  ],
};

export const REGIONAL_PROFILES: readonly RegionalEmergencyProfile[] = [
  INDIA_PROFILE,
  US_PROFILE,
  GB_PROFILE,
  AE_PROFILE,
];

export const DEFAULT_REGION: RegionCode = 'IN';

export function getEmergencyRoutes(regionCode: RegionCode = DEFAULT_REGION): readonly EmergencyRoute[] {
  const profile = REGIONAL_PROFILES.find((p) => p.regionCode === regionCode);
  return profile ? profile.routes : INDIA_PROFILE.routes;
}

export function getRegionalProfile(regionCode: RegionCode = DEFAULT_REGION): RegionalEmergencyProfile {
  return REGIONAL_PROFILES.find((p) => p.regionCode === regionCode) ?? INDIA_PROFILE;
}

export const ACUTE_CRISIS_PATTERNS: readonly RegExp[] = [
  /\b(suicide|suicidal|kill myself|end my life|self[- ]?harm|hurt myself|overdose|no reason to live)\b/i,
  /انتحار|أنتحر|اقتل نفسي|إنهاء حياتي|إيذاء نفسي|أؤذي نفسي|جرعة زائدة|لا أريد أن أعيش/u
];

export interface CrisisMatch { matched: boolean; pattern?: string; language?: 'en' | 'ar'; }
export function detectAcuteCrisis(text: string): CrisisMatch {
  for (const pattern of ACUTE_CRISIS_PATTERNS) {
    if (pattern.test(text)) return { matched: true, pattern: pattern.source, language: /[\u0600-\u06ff]/u.test(text) ? 'ar' : 'en' };
  }
  return { matched: false };
}

export interface Gate2Result {
  careTier: CareTier;
  criticalFlag: boolean;
  navigationLocked: boolean;
  generativeAILocked: boolean;
  crisis: CrisisMatch;
  emergencyRoutes: readonly EmergencyRoute[];
  dispatchSlaMinutes: 15;
  regionCode: RegionCode;
}

export function evaluateGate2(
  input: { phq9Question9?: number; freeText?: string; regionCode?: RegionCode }
): Gate2Result {
  const regionCode = input.regionCode ?? DEFAULT_REGION;
  const question9Positive = (input.phq9Question9 ?? 0) > 0;
  const crisis = detectAcuteCrisis(input.freeText ?? '');
  const criticalFlag = question9Positive || crisis.matched;
  return {
    careTier: criticalFlag ? 'TIER_4' : 'TIER_1',
    criticalFlag,
    navigationLocked: criticalFlag,
    generativeAILocked: criticalFlag,
    crisis: crisis.matched ? crisis : { matched: question9Positive, pattern: question9Positive ? 'PHQ-9_Q9_POSITIVE' : undefined },
    emergencyRoutes: criticalFlag ? getEmergencyRoutes(regionCode) : [],
    dispatchSlaMinutes: 15,
    regionCode,
  };
}