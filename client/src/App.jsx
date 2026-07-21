import React from 'react';
import { CityProvider } from './context/CityContext';
import { LeadModalProvider } from './context/LeadModalContext';

import { SEOHead } from './components/common/SEOHead';
import { Header } from './components/layout/Header';
import { Hero } from './components/hero/Hero';
import { BrandBar } from './components/trust/BrandBar';
import { GuaranteeBadges } from './components/trust/GuaranteeBadges';
import { WhyChooseUs } from './components/sections/WhyChooseUs';
import { ServicesGrid } from './components/sections/ServicesGrid';
import { IndustriesServed } from './components/sections/IndustriesServed';
import { InstallationProcess } from './components/sections/InstallationProcess';
import { FeaturedProducts } from './components/sections/FeaturedProducts';
import { ProjectsGallery } from './components/sections/ProjectsGallery';
import { BeforeAfterSlider } from './components/sections/BeforeAfterSlider';
import { SecurityCalculator } from './components/sections/SecurityCalculator';
import { StatsSection } from './components/sections/StatsSection';
import { TestimonialsSection } from './components/sections/TestimonialsSection';
import { FAQSection } from './components/sections/FAQSection';
import { BlogSection } from './components/sections/BlogSection';
import { CTABanner } from './components/sections/CTABanner';
import { ContactSection } from './components/sections/ContactSection';
import { Footer } from './components/layout/Footer';

import { StickyFloatingButtons } from './components/common/StickyFloatingButtons';
import { FreeInspectionPopup } from './components/common/FreeInspectionPopup';
import { ExitIntentModal } from './components/common/ExitIntentModal';
import { ServiceDetailModal } from './components/common/ServiceDetailModal';
import { ProductDetailModal } from './components/common/ProductDetailModal';
import { BlogDetailModal } from './components/common/BlogDetailModal';
import { LightboxModal } from './components/common/LightboxModal';
import { ScrollToTop } from './components/common/ScrollToTop';
import { NotificationToast } from './components/common/NotificationToast';

function App() {
  return (
    <CityProvider>
      <LeadModalProvider>
        <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-brand-red selection:text-white">
          <SEOHead />
          <Header />
          <main>
            <Hero />
            <BrandBar />
            <GuaranteeBadges />
            <WhyChooseUs />
            <ServicesGrid />
            <IndustriesServed />
            <InstallationProcess />
            <FeaturedProducts />
            <ProjectsGallery />
            <BeforeAfterSlider />
            <SecurityCalculator />
            <StatsSection />
            <TestimonialsSection />
            <FAQSection />
            <BlogSection />
            <CTABanner />
            <ContactSection />
          </main>
          <Footer />

          {/* Interactive Floating Utilities & Modals */}
          <StickyFloatingButtons />
          <FreeInspectionPopup />
          <ExitIntentModal />
          <ServiceDetailModal />
          <ProductDetailModal />
          <BlogDetailModal />
          <LightboxModal />
          <ScrollToTop />
          <NotificationToast />
        </div>
      </LeadModalProvider>
    </CityProvider>
  );
}

export default App;
