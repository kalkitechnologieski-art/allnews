import { Metadata } from 'next';
import Header from '../components/ui/Header';
import Footer from '../components/ui/Footer';
import AgencyCard from '../components/ui/AgencyCard';
import { allAgencies } from '../lib/data/agencies-data';
import { generatePageMetadata } from '../lib/seo/metadata';

export const metadata: Metadata = generatePageMetadata(
  'Full Directory of Digital Marketing Agencies in India – 2026',
  'Complete list of digital marketing agencies across all Indian states and cities.',
  '/agencies'
);

export default function AgenciesPage() {
  return (
    <>
      <Header />
      <section className="mb-12">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900">All Digital Marketing Agencies in India</h1>
        <p className="text-gray-600 mt-2">Showing {allAgencies.length} agencies from across the country.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
          {allAgencies.map((agency) => (
            <AgencyCard key={agency.id} agency={agency} />
          ))}
        </div>
      </section>
      <Footer />
    </>
  );
}
