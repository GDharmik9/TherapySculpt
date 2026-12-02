import ProfileSafetyPlan from '../components/profile/ProfileSafetyPlan';

export default async function SafetyPlanPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  return (
    <ProfileSafetyPlan
      locale={lang === 'ar' ? 'ar' : 'en'}
      showProfile={false}
    />
  );
}
