import { InteractiveScreener } from '../components/InteractiveScreener';

export default async function Screeners({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return <InteractiveScreener locale={lang === 'ar' ? 'ar' : 'en'} />;
}