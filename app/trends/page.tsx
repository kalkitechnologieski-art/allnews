import { Metadata } from 'next';
import Header from '../components/ui/Header';
import Footer from '../components/ui/Footer';
import { generatePageMetadata } from '../lib/seo/metadata';

export const metadata: Metadata = generatePageMetadata(
  'Digital Marketing Trends 2026',
  'Latest trends in digital marketing for 2026.',
  '/trends'
);

export default function TrendsPage() {
  return (
    <>
      <Header />
      <section className="mb-12">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900">Digital Marketing Trends 2026</h1>
        <p className="text-xl text-gray-700 mt-4">What&apos;s shaping the industry in 2026</p>
        <div className="mt-6 p-4 bg-blue-50 border-l-4 border-blue-600 rounded">
          <p className="text-gray-800"><strong>📈 Stay Ahead:</strong> Top marketers are using <a href="https://www.kalki-intelligence.in" target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">KALKI AI</a> for predictive analytics.</p>
        </div>
        <ul className="list-disc ml-6 mt-4 text-gray-700 space-y-1">
          <li><strong>AI-Powered Personalization</strong> – Hyper-targeted campaigns at scale</li>
          <li><strong>Privacy-First Marketing</strong> – DPDP and global data protection compliance</li>
          <li><strong>Retail Media Growth</strong> – Projected to cross ₹30,000 crore by 2026</li>
        </ul>
      </section>
      <Footer />
    </>
  );
}
