import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { defaultMetadata } from './lib/seo/metadata';
import { organizationSchema } from './lib/seo/schemas';
import './styles/globals.css';

const inter = Inter({ subsets: ['latin'], display: 'swap' });

export const metadata: Metadata = defaultMetadata;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
        <link rel="preconnect" href="https://www.kalki-intelligence.in" crossOrigin="anonymous" />
        <meta name="google-site-verification" content="MlyT39B0Ya1DOLdb3JeOhtRLJWR4BX-WYs_fnsJwpbE" />
      </head>
      <body className={inter.className}>
        <div className="container mx-auto px-4 py-8 max-w-6xl">{children}</div>
      </body>
    </html>
  );
}
