import { profile } from './site';

export const portfolioUrl = 'https://sthb2025.github.io/jackson-portfolio/';
const personId = `${portfolioUrl}#innocent-jackson`;
const websiteId = `${portfolioUrl}#website`;

export function portfolioStructuredData(canonicalUrl?: string) {
  const graph: object[] = [
    {
      '@type': 'Person',
      '@id': personId,
      name: profile.fullName,
      url: portfolioUrl,
      jobTitle: 'Entrepreneur and Business Development Strategist',
      description: profile.bio,
      address: { '@type': 'PostalAddress', addressLocality: 'Cape Town', addressCountry: 'South Africa' },
      sameAs: [profile.linkedin, 'https://github.com/STHB2025'],
      knowsAbout: ['Website development', 'Business development', 'Technology', 'Entrepreneurship', 'Hospitality', 'Digital inclusion'],
    },
    {
      '@type': 'WebSite',
      '@id': websiteId,
      url: portfolioUrl,
      name: 'Innocent Jackson Professional Portfolio',
      description: 'Professional portfolio of Innocent Jackson, covering website development, business development, technology and hospitality.',
      publisher: { '@id': personId },
    },
  ];
  if (canonicalUrl) graph.push({
    '@type': 'WebPage',
    '@id': `${canonicalUrl}#webpage`,
    url: canonicalUrl,
    isPartOf: { '@id': websiteId },
    about: { '@id': personId },
  });
  if (canonicalUrl?.endsWith('/work/senior-tech-hub/')) graph.push({
    '@type': 'Organization',
    '@id': 'https://sthb2025.github.io/senior-tech-hub-site/#organization',
    name: 'Senior Tech Hub',
    url: 'https://sthb2025.github.io/senior-tech-hub-site/',
    description: 'A founder-led digital inclusion initiative supporting everyday technology learning.',
    founder: { '@id': personId },
  });
  return { '@context': 'https://schema.org', '@graph': graph };
}
