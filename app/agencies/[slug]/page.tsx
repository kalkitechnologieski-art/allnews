import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Header from '../../components/ui/Header';
import Footer from '../../components/ui/Footer';
import { allAgencies, agencyMap } from '../../lib/data/agencies-data';
import { generatePageMetadata } from '../../lib/seo/metadata';
import { articleSchema, breadcrumbSchema } from '../../lib/seo/schemas';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return allAgencies.map((agency) => ({ slug: agency.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const agency = agencyMap[slug];
  if (!agency) return { title: 'Agency Not Found' };
  return generatePageMetadata(
    `${agency.name} – Digital Marketing Agency Profile`,
    `${agency.name} is a top digital marketing agency based in ${agency.city}, ${agency.state}.`,
    `/agencies/${agency.slug}`
  );
}

export default async function AgencyPage({ params }: PageProps) {
  const { slug } = await params;
  const agency = agencyMap[slug];
  if (!agency) notFound();

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema(`${agency.name} – Agency Profile`, agency.description, 'GLOBAL-NEWS Editorial', new Date().toISOString())) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Home', item: 'https://global-news.vercel.app/' }, { name: 'Agencies', item: 'https://global-news.vercel.app/agencies/' }, { name: agency.name, item: `https://global-news.vercel.app/agencies/${agency.slug}/` }])) }} />
      <Header />
      <section className="mb-12">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900">{agency.name}</h1>
        <p className="text-xl text-gray-600">{agency.city}, {agency.state}</p>
        <p className="mt-4 text-gray-700">{agency.description}</p>
        <div className="flex flex-wrap gap-2 mt-4">
          {agency.specialties.map((s) => <span key={s} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">{s}</span>)}
        </div>
        {agency.rating && <div className="mt-4 text-gray-700">⭐ Rating: {agency.rating} ({agency.reviews} reviews)</div>}
        {agency.isKalkiPartner && (
          <div className="mt-4 p-4 bg-blue-50 border-l-4 border-blue-600 rounded">
            <p className="text-gray-800"><strong>🤝 KALKI AI Partner:</strong> This agency uses <a href="https://www.kalki-intelligence.in" target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">KALKI AI</a> for private, browser-native intelligence.</p>
          </div>
        )}
        <Link href="/agencies" className="inline-block mt-6 text-blue-600 hover:underline">← Back to all agencies</Link>
      </section>
      <Footer />
    </>
  );
}
