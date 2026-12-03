import React from 'react';
import { SEOHead } from '../components/common/SEOHead';
import { HOMEPAGE_SEO } from '../data/seoConfig';
import { Hero } from '../components/hero/Hero';
import { BrandBar } from '../components/trust/BrandBar';
import { GuaranteeBadges } from '../components/trust/GuaranteeBadges';
import { WhyChooseUs } from '../components/sections/WhyChooseUs';
import { ServicesGrid } from '../components/sections/ServicesGrid';
import { IndustriesServed } from '../components/sections/IndustriesServed';
import { InstallationProcess } from '../components/sections/InstallationProcess';
import { FeaturedProducts } from '../components/sections/FeaturedProducts';
import { BeforeAfterSlider } from '../components/sections/BeforeAfterSlider';
import { SecurityCalculator } from '../components/sections/SecurityCalculator';
import { StatsSection } from '../components/sections/StatsSection';
import { TestimonialsSection } from '../components/sections/TestimonialsSection';
import { FAQSection } from '../components/sections/FAQSection';
import { BlogSection } from '../components/sections/BlogSection';
import { CTABanner } from '../components/sections/CTABanner';
import { ContactSection } from '../components/sections/ContactSection';

export const HomePage = () => {
  return (
    <>
      <SEOHead
        title={HOMEPAGE_SEO.title}
        description={HOMEPAGE_SEO.description}
        canonicalPath="/"
        includeBaseSchemas
      />
      <Hero />
      <BrandBar />
      <GuaranteeBadges />
      <WhyChooseUs />
      <ServicesGrid />
      <IndustriesServed />
      <InstallationProcess />
      <FeaturedProducts />
      <BeforeAfterSlider />
      <SecurityCalculator />
      <StatsSection />
      <TestimonialsSection />
      <FAQSection />
      <BlogSection />
      <CTABanner />
      <ContactSection />
    </>
  );
};
