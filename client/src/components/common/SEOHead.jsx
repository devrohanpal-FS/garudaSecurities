import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useCity } from '../../context/CityContext';
import { getLocalBusinessSchema, getFAQSchema } from '../../utils/schemaGenerator';
import { faqData } from '../../data/faqData';

export const SEOHead = ({ title, description }) => {
  const { selectedCity } = useCity();

  const defaultTitle = `GarudaSecurities | #1 CCTV Camera & Security Systems Installation in ${selectedCity.name}`;
  const defaultDesc = `India's premier CCTV camera installation, IP surveillance, biometric attendance, fire alarms & AMC maintenance company serving ${selectedCity.name} NCR. 1-Year Warranty & Same Day Installation.`;

  const pageTitle = title || defaultTitle;
  const pageDesc = description || defaultDesc;

  const localSchema = getLocalBusinessSchema();
  const faqSchema = getFAQSchema(faqData);

  return (
    <Helmet>
      <title>{pageTitle}</title>
      <meta name="description" content={pageDesc} />
      <meta name="keywords" content={`CCTV Installation ${selectedCity.name}, Security Camera ${selectedCity.name}, IP Camera, Biometric Attendance, Fire Alarm, Boom Barrier, CCTV AMC`} />
      <link rel="canonical" href="https://www.garudasecurities.com/" />

      {/* Open Graph Meta Tags */}
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={pageDesc} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content="https://www.garudasecurities.com/" />
      <meta property="og:image" content="https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=1200&q=80" />

      {/* Twitter Cards */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={pageDesc} />
      <meta name="twitter:image" content="https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=1200&q=80" />

      {/* Structured Data JSON-LD Schemas */}
      <script type="application/ld+json">{JSON.stringify(localSchema)}</script>
      <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
    </Helmet>
  );
};
