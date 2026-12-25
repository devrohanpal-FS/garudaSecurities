import { BUSINESS_INFO, SITE_URL } from '../data/seoConfig.js';

export const getOrganizationSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${SITE_URL}/#organization`,
  name: BUSINESS_INFO.name,
  alternateName: BUSINESS_INFO.alternateName,
  url: `${SITE_URL}/`,
  ...(BUSINESS_INFO.googleProfileUrl ? { sameAs: [BUSINESS_INFO.googleProfileUrl] } : {}),
  logo: {
    '@type': 'ImageObject',
    url: BUSINESS_INFO.logo,
  },
  founder: {
    '@type': 'Person',
    name: BUSINESS_INFO.founder,
  },
  email: BUSINESS_INFO.email,
  telephone: BUSINESS_INFO.telephone,
  address: {
    '@type': 'PostalAddress',
    ...BUSINESS_INFO.address,
  },
  areaServed: BUSINESS_INFO.areasServed.map((city) => ({
    '@type': 'City',
    name: city,
  })),
});

export const getWebSiteSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  url: `${SITE_URL}/`,
  name: BUSINESS_INFO.name,
  publisher: {
    '@id': `${SITE_URL}/#organization`,
  },
  inLanguage: 'en-IN',
});

export const getLocalBusinessSchema = (areaServedList = BUSINESS_INFO.areasServed, pageUrl = `${SITE_URL}/`) => ({
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': `${SITE_URL}/#localbusiness`,
  name: BUSINESS_INFO.name,
  alternateName: BUSINESS_INFO.alternateName,
  url: pageUrl,
  image: BUSINESS_INFO.logo,
  telephone: BUSINESS_INFO.telephone,
  email: BUSINESS_INFO.email,
  address: {
    '@type': 'PostalAddress',
    ...BUSINESS_INFO.address,
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '10:00',
      closes: '20:00',
    },
  ],
  areaServed: areaServedList.map((city) => ({
    '@type': 'City',
    name: city,
  })),
});

export const getServiceSchema = ({
  name,
  description,
  url,
  serviceType,
  areaServed = BUSINESS_INFO.areasServed,
  image,
}) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name,
  description,
  serviceType: serviceType || name,
  url,
  ...(image ? { image } : {}),
  provider: {
    '@id': `${SITE_URL}/#organization`,
  },
  areaServed: areaServed.map((city) => ({
    '@type': 'City',
    name: city,
  })),
});

export const getBreadcrumbSchema = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, idx) => ({
    '@type': 'ListItem',
    position: idx + 1,
    name: item.name,
    item: item.url.startsWith('http') ? item.url : `${SITE_URL}${item.url}`,
  })),
});

export const getArticleSchema = ({
  title,
  description,
  url,
  image,
  datePublished,
  dateModified,
  authorName,
  keywords,
  articleSection,
  wordCount,
}) => ({
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: title,
  description,
  mainEntityOfPage: {
    '@type': 'WebPage',
    '@id': url,
  },
  ...(image ? { image: [image] } : {}),
  datePublished,
  dateModified: dateModified || datePublished,
  ...(articleSection ? { articleSection } : {}),
  ...(keywords && keywords.length ? { keywords: keywords.join(', ') } : {}),
  ...(wordCount ? { wordCount } : {}),
  author: {
    '@type': authorName?.includes('Himanshu') ? 'Person' : 'Organization',
    name: authorName,
    url: `${SITE_URL}/about/`,
  },
  publisher: {
    '@type': 'Organization',
    name: BUSINESS_INFO.name,
    logo: {
      '@type': 'ImageObject',
      url: BUSINESS_INFO.logo,
    },
  },
  inLanguage: 'en-IN',
});

export const getFAQSchema = (faqs = []) => {
  if (!faqs || faqs.length === 0) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };
};
