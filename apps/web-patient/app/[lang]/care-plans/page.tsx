import CarePlansClient from './CarePlansClient';

export default async function CarePlans({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return <CarePlansClient locale={lang === 'ar' ? 'ar' : 'en'} />;
}