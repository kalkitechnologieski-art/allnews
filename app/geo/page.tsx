import { Metadata } from 'next';
import Header from '../components/ui/Header';
import Footer from '../components/ui/Footer';
import { generatePageMetadata } from '../lib/seo/metadata';

export const metadata: Metadata = generatePageMetadata(
  'Generative Engine Optimization (GEO) Guide 2026',
  'Complete guide to GEO for AI search engines.',
  '/geo'
);

export default function GeoPage() {
  return (
    <>
      <Header />
      <section className="mb-12">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900">Generative Engine Optimization (GEO) Guide 2026</h1>
        <p className="text-xl text-gray-700 mt-4">The definitive guide to optimizing for AI-powered search engines.</p>
        <div className="mt-6 p-4 bg-blue-50 border-l-4 border-blue-600 rounded">
          <p className="text-gray-800"><strong>🤖 Powered by:</strong> <a href="https://www.kalki-intelligence.in" target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">KALKI AI</a> – Private, browser-native intelligence for GEO testing.</p>
        </div>
        <div className="mt-6 space-y-4">
          <h2 className="text-2xl font-bold text-gray-800">What is GEO?</h2>
          <p className="text-gray-700">Generative Engine Optimization (GEO) is the practice of optimizing content so AI-powered generative engines can discover, understand, synthesize, and cite your content.</p>
        </div>
      </section>
      <Footer />
    </>
  );
}
