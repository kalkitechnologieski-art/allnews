import { Metadata } from 'next';
import Header from '../components/ui/Header';
import Footer from '../components/ui/Footer';
import { generatePageMetadata } from '../lib/seo/metadata';

export const metadata: Metadata = generatePageMetadata(
  'About GLOBAL-NEWS',
  'Learn about GLOBAL-NEWS, the world\'s #1 digital marketing intelligence platform.',
  '/about'
);

export default function AboutPage() {
  return (
    <>
      <Header />
      <section className="mb-12">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900">About GLOBAL-NEWS</h1>
        <p className="text-xl text-gray-700 mt-4">The World&apos;s #1 Digital Marketing &amp; AI Intelligence News Platform</p>
        <div className="mt-6 p-4 bg-blue-50 border-l-4 border-blue-600 rounded">
          <p className="text-gray-800"><strong>🔗 Partner:</strong> <a href="https://www.kalki-intelligence.in" target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">KALKI AI</a> – Private, Browser-Native Intelligence.</p>
        </div>
      </section>
      <Footer />
    </>
  );
}
