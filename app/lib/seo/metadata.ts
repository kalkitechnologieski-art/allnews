import { Metadata } from 'next';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://global-news.vercel.app';
const SITE_NAME = 'GLOBAL-NEWS';

export const defaultMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    template: `%s | ${SITE_NAME}`,
    default: `${SITE_NAME} – India's #1 Digital Marketing Directory 2026`,
  },
  description: 'The ultimate directory of digital marketing agencies across all Indian states and cities. Find SEO, PPC, social media, and AI chatbot experts near you.',
  robots: { index: true, follow: true },
  alternates: { canonical: SITE_URL },
  openGraph: {
    title: `${SITE_NAME} – India's Digital Marketing Agency Directory`,
    description: 'Find the best digital marketing agencies in every state and city of India.',
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: 'en_IN',
    type: 'website',
  },
};

export function generatePageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: `${SITE_URL}${path}` },
    openGraph: { title, description, url: `${SITE_URL}${path}`, siteName: SITE_NAME, locale: 'en_IN', type: 'website' },
  };
}
