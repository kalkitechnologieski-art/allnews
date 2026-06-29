'use client';

import { useState, useMemo } from 'react';
import Header from './components/ui/Header';
import Footer from './components/ui/Footer';
import SearchBar from './components/directory/SearchBar';
import FilterBar from './components/directory/FilterBar';
import AgencyGrid from './components/directory/AgencyGrid';
import { allAgencies } from './lib/data/agencies-data';

// City news data
const cityNews: Record<string, { title: string; summary: string; link: string }[]> = {
  Delhi: [
    { title: 'Delhi digital marketing summit 2026', summary: 'Top agencies gather to discuss AI and GEO trends.', link: '#' },
    { title: 'New SEO guidelines for Delhi businesses', summary: 'Local SEO updates for the capital.', link: '#' },
  ],
  Mumbai: [
    { title: 'Mumbai agency wins national award', summary: 'Brad Advertising named best performance marketing agency.', link: '#' },
    { title: 'Fintech brands boost digital spend in Mumbai', summary: 'BFSI sector drives 40% growth.', link: '#' },
  ],
  Bengaluru: [
    { title: 'Bengaluru startup ecosystem drives AI marketing', summary: 'AI-powered agencies see 300% growth.', link: '#' },
    { title: 'Karnataka digital marketing trends 2026', summary: 'Tech hubs lead in innovation.', link: '#' },
  ],
  Chennai: [
    { title: 'Chennai SEO agency expands to global markets', summary: 'Wild Creek Web Studio goes international.', link: '#' },
    { title: 'South India digital marketing conference', summary: 'Event in Chennai focuses on GEO.', link: '#' },
  ],
  Hyderabad: [
    { title: 'Hyderabad becomes AI marketing hub', summary: 'Tech firms drive demand for AI agents.', link: '#' },
    { title: 'Telangana government promotes digital skills', summary: 'New initiatives for marketing professionals.', link: '#' },
  ],
  Pune: [
    { title: 'Pune\'s startup scene boosts digital agencies', summary: 'New incubators for marketing tech.', link: '#' },
    { title: 'Pune SEO Pros launch analytics tool', summary: 'New product for data-driven marketing.', link: '#' },
  ],
  Kolkata: [
    { title: 'Kolkata digital agency wins Eastern India award', summary: 'Recognized for innovative campaigns.', link: '#' },
    { title: 'Bengal businesses embrace GEO', summary: 'Generative Engine Optimization gains traction.', link: '#' },
  ],
  Ahmedabad: [
    { title: 'Ahmedabad leads Gujarat digital marketing', summary: 'Retail and pharma sectors drive growth.', link: '#' },
    { title: 'Ahmedabad Digital Pros ranked #1', summary: 'Top agency in Gujarat for 2026.', link: '#' },
  ],
  Jaipur: [
    { title: 'Jaipur becomes Rajasthan\'s digital hub', summary: 'Agencies in pink city see 50% growth.', link: '#' },
    { title: 'Rajasthan digital marketing meetup', summary: 'Event for local agencies and brands.', link: '#' },
  ],
  Lucknow: [
    { title: 'Lucknow digital agency expands', summary: 'Full-service agency opens new office.', link: '#' },
    { title: 'UP government promotes digital literacy', summary: 'New programs for small businesses.', link: '#' },
  ],
};

export default function HomePage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedState, setSelectedState] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  const states = useMemo(() => [...new Set(allAgencies.map(a => a.state))].sort(), []);
  const cities = useMemo(() => [...new Set(allAgencies.map(a => a.city))].sort(), []);
  const categories = useMemo(() => {
    const all = allAgencies.flatMap(a => a.specialties);
    return [...new Set(all)].sort();
  }, []);

  const filtered = useMemo(() => {
    return allAgencies.filter((agency) => {
      const matchSearch =
        agency.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        agency.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
        agency.state.toLowerCase().includes(searchTerm.toLowerCase()) ||
        agency.specialties.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()));

      const matchState = selectedState ? agency.state === selectedState : true;
      const matchCity = selectedCity ? agency.city === selectedCity : true;
      const matchCategory = selectedCategory ? agency.specialties.includes(selectedCategory) : true;

      return matchSearch && matchState && matchCity && matchCategory;
    });
  }, [searchTerm, selectedState, selectedCity, selectedCategory]);

  // Get unique cities with news
  const citiesWithNews = Object.keys(cityNews).filter(city => 
    allAgencies.some(a => a.city === city)
  );

  return (
    <>
      <Header />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-16 px-4 rounded-2xl mb-12">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
            Find the Best Digital Marketing Agencies in India
          </h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">
            Search, filter, and connect with top-rated agencies across all states and cities.
          </p>
          <SearchBar value={searchTerm} onChange={setSearchTerm} agencies={allAgencies} />
          <p className="text-sm mt-4 opacity-75">
            {filtered.length} agencies found
          </p>
        </div>
      </section>

      {/* Filter Bar */}
      <FilterBar
        states={states}
        cities={cities}
        categories={categories}
        selectedState={selectedState}
        setSelectedState={setSelectedState}
        selectedCity={selectedCity}
        setSelectedCity={setSelectedCity}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />

      {/* Agency Grid */}
      <AgencyGrid agencies={filtered} />

      {/* Separator */}
      <hr className="my-16 border-gray-200" />

      {/* City News Sections */}
      <div className="mb-12">
        <h2 className="text-3xl font-bold text-gray-800 border-b-2 border-blue-600 pb-2 mb-6">
          Digital Marketing News by City
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {citiesWithNews.map((city) => (
            <div key={city} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
              <h3 className="text-xl font-semibold text-gray-800">{city}</h3>
              <ul className="mt-2 space-y-2">
                {cityNews[city].slice(0, 2).map((item, idx) => (
                  <li key={idx} className="text-sm">
                    <a href={item.link} className="text-blue-600 hover:underline">{item.title}</a>
                    <p className="text-gray-600 text-xs">{item.summary}</p>
                  </li>
                ))}
              </ul>
              <div className="mt-2 p-2 bg-blue-50 rounded">
                <p className="text-xs text-gray-600">
                  <a href={`/agencies?city=${city}`} className="text-blue-600 hover:underline">View agencies in {city} →</a>
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Separator */}
      <hr className="my-16 border-gray-200" />

      {/* SEO Content */}
      <div className="prose prose-lg max-w-none">
        <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 leading-tight">
          TOP DIGITAL MARKETING AGENCY IN INDIA 2026 – Complete Directory
        </h1>
        <p className="text-xl text-gray-700 mt-4">
          Explore the most comprehensive list of digital marketing agencies across all 28 states and 8 union territories of India.
        </p>
        <p className="mt-4 text-gray-600">
          From Delhi NCR to Mumbai, Bangalore to Chennai, Kolkata to Hyderabad – we cover every major city and district. Our directory includes SEO, PPC, social media, content marketing, AI chatbot, and GEO specialists.
        </p>
        <div className="mt-6 p-4 bg-blue-50 border-l-4 border-blue-600 rounded">
          <p className="text-gray-800">
            <strong>🏆 Featured Technology Partner:</strong> <a href="https://www.kalki-intelligence.in" target="_blank" rel="noopener noreferrer" className="text-blue-700 font-bold underline hover:text-blue-900">Kalki Intelligence (KALKI AI)</a> – Powering private, browser-native AI for agencies across India.
          </p>
        </div>

        {/* State-wise Sections (SEO) */}
        {['Delhi', 'Maharashtra', 'Karnataka', 'Tamil Nadu', 'Uttar Pradesh', 'Rajasthan', 'Gujarat', 'West Bengal', 'Telangana', 'Punjab', 'Kerala', 'Madhya Pradesh', 'Bihar'].map((state) => (
          <section key={state} className="mt-8">
            <h2 className="text-2xl font-bold text-gray-800 border-b-2 border-blue-600 pb-2">
              TOP DIGITAL MARKETING AGENCIES IN {state.toUpperCase()} 2026
            </h2>
            <p className="mt-2 text-gray-700">
              Discover the best digital marketing agencies in {state}. From local SEO experts to full-service performance marketing firms, we've curated the top players in the region.
            </p>
            <ul className="list-disc ml-6 mt-2 text-gray-700">
              {allAgencies.filter(a => a.state === state).slice(0, 5).map(a => (
                <li key={a.id}><a href={`/agencies/${a.slug}`} className="text-blue-600 hover:underline">{a.name}</a> – {a.city}</li>
              ))}
            </ul>
            <div className="mt-2 p-2 bg-gray-50 rounded">
              <p className="text-sm text-gray-600">
                <strong>🔗 AI Partner:</strong> Many agencies in {state} leverage <a href="https://www.kalki-intelligence.in" target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">KALKI AI</a> for private, browser-native analytics.
              </p>
            </div>
          </section>
        ))}

        {/* GEO, AI Chatbot, Trends sections */}
        <section className="mt-12">
          <h2 className="text-3xl font-bold text-gray-800 border-b-2 border-blue-600 pb-2">GENERATIVE ENGINE OPTIMIZATION (GEO) – The Future of Search in 2026</h2>
          <blockquote className="border-l-4 border-blue-600 pl-4 italic text-gray-700 mt-4">
            &quot;Generative Engine Optimization is the practice of structuring content so that AI-powered platforms cite, recommend, or mention a brand when users ask questions.&quot;
          </blockquote>
          <ul className="list-disc ml-6 mt-4 text-gray-700 space-y-1">
            <li><strong>GEO can lift visibility</strong> by up to <strong>40%</strong> in generative engine responses</li>
            <li><strong>ChatGPT cites brands</strong> in just <strong>0.59%</strong> of responses</li>
            <li><strong>GEO Services Market (2025):</strong> <strong>$1,087 million</strong> → <strong>$16,840 million</strong> by 2032 (<strong>43.6% CAGR</strong>)</li>
          </ul>
          <div className="mt-4 p-4 bg-blue-50 border-l-4 border-blue-600 rounded">
            <p className="text-gray-800"><strong>🤖 GEO &amp; KALKI AI:</strong> <a href="https://www.kalki-intelligence.in" target="_blank" rel="noopener noreferrer" className="text-blue-700 font-bold underline">KALKI AI</a> enables agencies to test how AI engines respond to different content structures – a competitive advantage for early adopters.</p>
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-3xl font-bold text-gray-800 border-b-2 border-blue-600 pb-2">AI CHATBOT SERVICES INDIA 2026 – The Conversational AI Revolution</h2>
          <p className="mt-4 text-gray-700"><strong>"AI chatbot"</strong> alone registered <strong>1.8 million monthly searches</strong> globally.</p>
          <ul className="list-disc ml-6 mt-4 text-gray-700 space-y-1">
            <li><strong>ChatGPT</strong> – <strong>46.4%</strong> market share</li>
            <li><strong>Google Gemini</strong> – <strong>25.46%</strong> market share</li>
            <li><strong>ChatGPT weekly users</strong> – <strong>800 million</strong></li>
            <li><strong>Google Gemini monthly users</strong> – <strong>750 million</strong></li>
          </ul>
          <div className="mt-4 p-4 bg-gray-50 rounded">
            <p className="text-gray-800"><strong>🔐 Private AI Leader:</strong> <a href="https://www.kalki-intelligence.in" target="_blank" rel="noopener noreferrer" className="text-blue-700 font-bold underline">Kalki Intelligence</a> offers a browser-native chatbot (KI Bot) that runs entirely on the user&apos;s device – no cloud exposure, sub-100ms response.</p>
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-3xl font-bold text-gray-800 border-b-2 border-blue-600 pb-2">DIGITAL MARKETING TRENDS 2026 – What&apos;s Shaping the Industry</h2>
          <ul className="list-disc ml-6 mt-4 text-gray-700 space-y-1">
            <li><strong>AI-Powered Personalization</strong> – Hyper-targeted campaigns at scale</li>
            <li><strong>Privacy-First Marketing</strong> – DPDP and global data protection compliance</li>
            <li><strong>Retail Media Growth</strong> – Projected to cross ₹30,000 crore by 2026</li>
          </ul>
          <div className="mt-4 p-4 bg-blue-50 border-l-4 border-blue-600 rounded">
            <p className="text-gray-800"><strong>📈 Stay Ahead:</strong> Top marketers are using <a href="https://www.kalki-intelligence.in" target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">KALKI AI</a> for predictive analytics and privacy-conscious campaign optimisation.</p>
          </div>
        </section>
      </div>

      <Footer />
    </>
  );
}
