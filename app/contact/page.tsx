import { Metadata } from 'next';
import Header from '../components/ui/Header';
import Footer from '../components/ui/Footer';
import { generatePageMetadata } from '../lib/seo/metadata';

export const metadata: Metadata = generatePageMetadata(
  'Contact GLOBAL-NEWS',
  'Get in touch with GLOBAL-NEWS.',
  '/contact'
);

export default function ContactPage() {
  return (
    <>
      <Header />
      <section className="mb-12">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900">Contact GLOBAL-NEWS</h1>
        <p className="text-xl text-gray-700 mt-4">We&apos;d love to hear from you.</p>
        <div className="mt-6 p-4 bg-blue-50 border-l-4 border-blue-600 rounded">
          <p className="text-gray-800"><strong>🔗 Visit:</strong> <a href="https://www.kalki-intelligence.in" target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">KALKI AI</a></p>
        </div>
      </section>
      <Footer />
    </>
  );
}
