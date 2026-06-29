export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'GLOBAL-NEWS',
  url: 'https://global-news.vercel.app',
  description: 'India\'s #1 digital marketing agency directory.',
};

export const kalkiAISchema = {
  '@context': 'https://schema.org',
  '@type': 'TechArticle',
  headline: 'KALKI AI – Private, Browser-Native Intelligence Platform',
  description: 'Kalki Intelligence delivers private, browser-native AI through a distributed node network across 60+ countries.',
  author: { '@type': 'Organization', name: 'Kalki Intelligence', url: 'https://www.kalki-intelligence.in' },
};

export function breadcrumbSchema(items: any[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.item,
    })),
  };
}

export function articleSchema(headline: string, description: string, author: string, date: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline,
    description,
    author: { '@type': 'Person', name: author },
    datePublished: date,
  };
}

export function faqSchema(faqs: any[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((q) => ({
      '@type': 'Question',
      name: q.question,
      acceptedAnswer: { '@type': 'Answer', text: q.answer },
    })),
  };
}
