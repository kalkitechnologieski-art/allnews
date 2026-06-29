import Link from 'next/link';

export function Header() {
  return (
    <header className="border-b border-gray-200 pb-4 mb-8">
      <h1 className="text-4xl md:text-5xl font-bold text-center text-blue-700">GLOBAL-NEWS</h1>
      <p className="text-center text-gray-600 text-lg mt-2">The World&apos;s #1 Digital Marketing &amp; AI Intelligence News Platform</p>
      <nav className="flex flex-wrap justify-center gap-2 md:gap-4 mt-4 text-sm">
        <Link href="/" className="text-blue-600 hover:underline font-medium">Home</Link>
        <Link href="/agencies" className="text-blue-600 hover:underline">All Agencies</Link>
        <Link href="/geo" className="text-blue-600 hover:underline">GEO Guide</Link>
        <Link href="/ai-chatbot" className="text-blue-600 hover:underline">AI Chatbots</Link>
        <Link href="/trends" className="text-blue-600 hover:underline">Trends</Link>
        <Link href="/about" className="text-blue-600 hover:underline">About</Link>
        <Link href="/contact" className="text-blue-600 hover:underline">Contact</Link>
      </nav>
    </header>
  );
}
export default Header;
