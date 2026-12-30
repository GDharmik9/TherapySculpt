'use client';

import { usePathname } from 'next/navigation';
import { getCorporateUrl, getDemoAppUrls } from '@therapy-sculpt/ui-kit';
import type { RegionCode } from '@therapy-sculpt/clinical-core';
import { usePatientPlatform } from './PatientPlatformProvider';

const regionOptions: { code: RegionCode; en: string; ar: string }[] = [
  { code: 'IN', en: 'India — 112 / Tele-MANAS 14416', ar: 'الهند — 112 / تيلي ماناس 14416' },
  { code: 'US', en: 'United States — 911 / 988', ar: 'الولايات المتحدة — 911 / 988' },
  { code: 'GB', en: 'United Kingdom — 999', ar: 'المملكة المتحدة — 999' },
  { code: 'AE', en: 'United Arab Emirates — 999', ar: 'الإمارات العربية المتحدة — 999' },
];

const navigation = [
  { route: '', en: 'Home', ar: 'الرئيسية' },
  { route: 'screeners', en: 'Interactive Check-In', ar: 'الفحص التفاعلي' },
  { route: 'dashboard', en: 'Healthspan & Vitals', ar: 'الصحة والعلامات الحيوية' },
  { route: 'calm-mind', en: 'Calm Mind Tools', ar: 'أدوات الهدوء الذهني' },
  { route: 'care-plans', en: 'Products & Care Plans', ar: 'المنتجات وخطط الرعاية' },
  { route: 'profile', en: 'Profile & Safety Plan', ar: 'الملف وخطة الأمان' },
  { route: 'privacy', en: 'Privacy & Settings', ar: 'الخصوصية والإعدادات' },
];

export function NavigationShell({ locale }: { locale: 'en' | 'ar' }) {
  const { region, setRegion, openSafetyDemo } = usePatientPlatform();
  const pathname = usePathname();
  // get current url then show the active menu in active color and show the other menu in default color
  const currentRoute = pathname.replace(`/${locale}`, '').replace(/^\//, '');
  console.log('currentRoute', currentRoute);
  const urls = getDemoAppUrls();
  const isArabic = locale === 'ar';
  const base = `/${locale}`;
  // The current portal's own link is omitted: this is the Patient site, so no
  // "Patient App" button here. Cross-site links (clinician/admin) are kept.
  const roles = [
    { href: `${base}/demo-journey`, en: 'Jury Guide', ar: 'دليل التقييم' },
    {
      href: `${urls.clinician}/${locale}/triage-board?demo=TRIAGE_NURSE`,
      en: 'Triage Nurse',
      ar: 'ممرضة الفرز',
    },
    {
      href: `${urls.clinician}/${locale}/comorbidity-brief?demo=PRIMARY_CARE_GP`,
      en: 'Family GP',
      ar: 'طبيب الأسرة',
    },
    {
      href: `${urls.admin}/${locale}/audit-ledger?demo=AUDITOR`,
      en: 'Audit Ledger',
      ar: 'سجل التدقيق',
    },
  ];
  const hrefRoute = roles.map((role) => role.href.replace(`/${locale}`, '').replace(/^\//, ''));

  return (
    <header className="patient-shell">
      <div className="patient-shell__utility">
        <div className="patient-shell__utility-inner">
          <div className="patient-shell__status">
            <span
              className="patient-shell__status-dot"
              aria-hidden="true"
            />
            <span>
              {isArabic
                ? 'بيانات تجريبية اصطناعية · تقييم حتمي للعافية'
                : 'Synthetic demo data supported — DECIDE-AI deterministic scoring'}
            </span>
          </div>
          <div className="patient-shell__utility-actions">
            <nav
              className="patient-shell__role-links"
              aria-label={
                isArabic ? 'بوابات العرض التجريبي' : 'Evaluator portals'
              }
            >
              {roles.map((role) => (
                <a
                  className={`patient-shell__role-link ${currentRoute === hrefRoute[roles.indexOf(role)] ? 'activeNav' : ''} `}
                  href={role.href}
                  key={role.en}
                  aria-current={
                    currentRoute === role.href.split('/').pop()
                      ? 'page'
                      : undefined
                  }
                >
                  {isArabic ? role.ar : role.en}
                </a>
              ))}
              <a
                className={`patient-shell__role-link ${currentRoute === 'corporate' ? 'activeNav' : ''} `}
                href={getCorporateUrl(locale)}
              >
                {isArabic ? 'الموقع المؤسسي' : 'Corporate'}
              </a>
            </nav>
            <label>
              <span className="sr-only">
                {isArabic ? 'منطقة الطوارئ' : 'Emergency region'}
              </span>
              <select
                className="patient-shell__region"
                aria-label={isArabic ? 'منطقة الطوارئ' : 'Emergency region'}
                value={region}
                onChange={(event) =>
                  setRegion(event.target.value as RegionCode)
                }
              >
                {regionOptions.map((option) => (
                  <option
                    value={option.code}
                    key={option.code}
                  >
                    {isArabic ? option.ar : option.en}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>
      </div>
      <div className="patient-shell__main-inner">
        <a
          className="patient-shell__brand"
          href={base}
          aria-label={
            isArabic ? 'الرئيسية TherapySculpt' : 'TherapySculpt home'
          }
        >
          <span
            className="patient-shell__brand-mark"
            aria-hidden="true"
          >
            TS
          </span>
          <span>TherapySculpt</span>
        </a>
        <nav
          className="patient-shell__nav"
          aria-label={isArabic ? 'التنقل الرئيسي' : 'Primary navigation'}
        >
          {navigation.map((item) => {
            const href = item.route ? `${base}/${item.route}` : base;
            const active = item.route
              ? pathname === href || pathname.startsWith(`${href}/`)
              : pathname === base;
            return (
              <a
                className="patient-shell__nav-link"
                href={href}
                key={item.route || 'home'}
                aria-current={active ? 'page' : undefined}
              >
                {isArabic ? item.ar : item.en}
              </a>
            );
          })}
        </nav>
        <div className="patient-shell__account">
          <button
            className="patient-shell__help"
            type="button"
            onClick={openSafetyDemo}
            aria-label={
              isArabic
                ? 'فتح عرض قفل الأمان'
                : 'Open immediate safety support demo'
            }
          >
            <span aria-hidden="true">✚</span>
            {isArabic ? 'مساعدة فورية' : 'Immediate Help'}
          </button>
          <a
            className="patient-shell__avatar"
            href={`${base}/profile`}
            aria-label={isArabic ? 'الملف الشخصي' : 'Patient profile'}
          >
            GD
          </a>
        </div>
      </div>
    </header>
  );
}