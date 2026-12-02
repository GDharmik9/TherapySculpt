import CalmMindStudio from '../components/calm/CalmMindStudio';

export default async function CalmMind({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  return <CalmMindStudio locale={lang === 'ar' ? 'ar' : 'en'} />;
}
