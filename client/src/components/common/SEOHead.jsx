import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import {
  SITE_URL,
  SITE_NAME,
  DEFAULT_OG_IMAGE,
  HOMEPAGE_SEO,
} from '../../data/seoConfig';
import {
  getOrganizationSchema,
  getLocalBusinessSchema,
  getWebSiteSchema,
} from '../../utils/schemaGenerator';
import { trackPageView } from '../../utils/analytics';

export const normalizeCanonicalPath = (canonicalPath = '/') => {
  if (!canonicalPath || canonicalPath === '/') return '/';
  const cleaned = canonicalPath.replace(/^\/+|\/+$/g, '');
  return cleaned ? `/${cleaned}/` : '/';
};

export const SEOHead = ({
  title,
  description,
  canonicalPath = '/',
  ogImage = DEFAULT_OG_IMAGE,
  ogType = 'website',
  noindex = false,
  schemas = [],
  includeBaseSchemas = false,
}) => {
  const pageTitle = title || HOMEPAGE_SEO.title;
  const pageDesc = description || HOMEPAGE_SEO.description;
  const normalizedPath = normalizeCanonicalPath(canonicalPath);
  const canonicalUrl = `${SITE_URL}${normalizedPath}`;
  const gscVerification = import.meta.env.VITE_GSC_VERIFICATION?.trim() || '';

  const baseSchemas = includeBaseSchemas
    ? [getOrganizationSchema(), getWebSiteSchema(), getLocalBusinessSchema()]
    : [];

  const allSchemas = [...baseSchemas, ...schemas].filter(Boolean);

  useEffect(() => {
    trackPageView(normalizedPath, pageTitle);
  }, [normalizedPath, pageTitle]);

  return (
    <Helmet>
      <html lang="en-IN" />
      <title>{pageTitle}</title>
      <meta name="description" content={pageDesc} />
      <meta
        name="robots"
        content={
          noindex
            ? 'noindex, nofollow'
            : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
        }
      />
      {!noindex && <link rel="canonical" href={canonicalUrl} />}

      {gscVerification && (
        <meta name="google-site-verification" content={gscVerification} />
      )}

      {/* Open Graph Meta Tags */}
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:locale" content="en_IN" />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={pageDesc} />
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={ogImage} />

      {/* Twitter Cards */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={pageDesc} />
      <meta name="twitter:image" content={ogImage} />

      {/* Structured Data JSON-LD Schemas */}
      {allSchemas.map((schemaObj, idx) => (
        <script key={`jsonld-${idx}`} type="application/ld+json">
          {JSON.stringify(schemaObj)}
        </script>
      ))}
    </Helmet>
  );
};
