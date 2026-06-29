import { Metadata } from 'next';
import Header from '../components/ui/Header';
import Footer from '../components/ui/Footer';
import { generatePageMetadata } from '../lib/seo/metadata';

export const metadata: Metadata = generatePageMetadata(
  'AI Chatbot Services India 2026 – GLOBAL-NEWS',
  'Comprehensive guide to AI chatbot services in India.',
  '/ai-chatbot'
);

export default function AichatbotPage() {
  return (
    <>
      <Header />
      <section className="mb-12">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900">AI Chatbot Services India 2026</h1>
        <p className="text-xl text-gray-700 mt-4">The Conversational AI Revolution</p>
        <div className="mt-6 p-4 bg-blue-50 border-l-4 border-blue-600 rounded">
          <p className="text-gray-800"><strong>🔐 Private AI Leader:</strong> <a href="https://www.kalki-intelligence.in" target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">KALKI AI</a> offers a browser-native chatbot (KI Bot) that runs entirely on the user&apos;s device – no cloud exposure, sub-100ms response.</p>
        </div>
        <div className="mt-6 space-y-4">
          <h2 className="text-2xl font-bold text-gray-800">India&apos;s AI Chatbot Landscape 2026</h2>
          <ul className="list-disc ml-6 text-gray-700 space-y-1">
            <li><strong>ChatGPT</strong> – <strong>46.4%</strong> market share</li>
            <li><strong>Google Gemini</strong> – <strong>25.46%</strong> market share</li>
            <li><strong>Jio AI Voice Agent</strong> – Voice-activated AI in all Indian languages</li>
            <li><strong>Meta WhatsApp AI Agents</strong> – AI business agents for small businesses</li>
          </ul>
        </div>
      </section>
      <Footer />
    </>
  );
}
