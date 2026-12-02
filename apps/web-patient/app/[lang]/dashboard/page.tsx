import DashboardClient from './DashboardClient';

export default async function PatientDashboard({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return <DashboardClient locale={lang === 'ar' ? 'ar' : 'en'} />;
}