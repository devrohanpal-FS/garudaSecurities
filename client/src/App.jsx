import React, { Suspense, lazy, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { CityProvider } from './context/CityContext';
import { LeadModalProvider } from './context/LeadModalContext';

import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { HomePage } from './pages/HomePage';

import { StickyFloatingButtons } from './components/common/StickyFloatingButtons';
import { FreeInspectionPopup } from './components/common/FreeInspectionPopup';
import { ExitIntentModal } from './components/common/ExitIntentModal';
import { ServiceDetailModal } from './components/common/ServiceDetailModal';
import { ProductDetailModal } from './components/common/ProductDetailModal';
import { BlogDetailModal } from './components/common/BlogDetailModal';
import { LightboxModal } from './components/common/LightboxModal';
import { ScrollToTop } from './components/common/ScrollToTop';
import { NotificationToast } from './components/common/NotificationToast';

const ServicesIndexPage = lazy(() =>
  import('./pages/ServicesIndexPage').then((m) => ({ default: m.ServicesIndexPage }))
);
const ServiceDetailPage = lazy(() =>
  import('./pages/ServiceDetailPage').then((m) => ({ default: m.ServiceDetailPage }))
);
const LocationLandingPage = lazy(() =>
  import('./pages/LocationLandingPage').then((m) => ({ default: m.LocationLandingPage }))
);
const BlogIndexPage = lazy(() =>
  import('./pages/BlogIndexPage').then((m) => ({ default: m.BlogIndexPage }))
);
const BlogDetailPage = lazy(() =>
  import('./pages/BlogDetailPage').then((m) => ({ default: m.BlogDetailPage }))
);
const ProductsPage = lazy(() =>
  import('./pages/CatalogProjectsPages').then((m) => ({ default: m.ProductsPage }))
);
const ProjectsPage = lazy(() =>
  import('./pages/CatalogProjectsPages').then((m) => ({ default: m.ProjectsPage }))
);
const ContactPage = lazy(() =>
  import('./pages/CatalogProjectsPages').then((m) => ({ default: m.ContactPage }))
);
const LegalPage = lazy(() =>
  import('./pages/CatalogProjectsPages').then((m) => ({ default: m.LegalPage }))
);
const NotFoundPage = lazy(() =>
  import('./pages/CatalogProjectsPages').then((m) => ({ default: m.NotFoundPage }))
);

const RouteScrollManager = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = hash.replace('#', '');
      const timer = setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 60);
      return () => clearTimeout(timer);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
};

function App() {
  return (
    <CityProvider>
      <LeadModalProvider>
        <RouteScrollManager />
        <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-brand-red selection:text-white">
          <Header />
          <main>
            <Suspense
              fallback={
                <div className="min-h-[60vh] bg-slate-50 flex items-center justify-center text-slate-600 text-sm font-heading">
                  Loading...
                </div>
              }
            >
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/services" element={<ServicesIndexPage />} />
                <Route path="/services/:slug" element={<ServiceDetailPage />} />

                {/* Priority Location Landing Pages */}
                <Route path="/cctv-installation-in-delhi" element={<LocationLandingPage locationId="delhi" />} />
                <Route path="/cctv-installation-in-noida" element={<LocationLandingPage locationId="noida" />} />
                <Route path="/cctv-installation-in-greater-noida" element={<LocationLandingPage locationId="greater-noida" />} />
                <Route path="/cctv-installation-in-ghaziabad" element={<LocationLandingPage locationId="ghaziabad" />} />
                <Route path="/cctv-installation-in-gurugram" element={<LocationLandingPage locationId="gurugram" />} />
                <Route path="/cctv-installation-in-faridabad" element={<LocationLandingPage locationId="faridabad" />} />

                <Route path="/products" element={<ProductsPage />} />
                <Route path="/projects" element={<ProjectsPage />} />
                <Route path="/blog" element={<BlogIndexPage />} />
                <Route path="/blog/:slug" element={<BlogDetailPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/privacy-policy" element={<LegalPage type="privacy" />} />
                <Route path="/terms-of-service" element={<LegalPage type="terms" />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </Suspense>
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
