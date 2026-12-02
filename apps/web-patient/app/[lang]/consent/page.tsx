import PrivacySettings from '../components/privacy/PrivacySettings';

export default async function Consent({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  return <PrivacySettings locale={lang === 'ar' ? 'ar' : 'en'} />;
}
