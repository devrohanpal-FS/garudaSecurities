import React, { useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { CityProvider } from './context/CityContext';
import { LeadModalProvider } from './context/LeadModalContext';
import { LEGACY_SERVICE_REDIRECTS, SEO_SERVICES } from './data/seoConfig';
import { blogsData, getBlogPath } from './data/blogsData';

import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesIndexPage } from './pages/ServicesIndexPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { LocationLandingPage } from './pages/LocationLandingPage';
import { BlogIndexPage } from './pages/BlogIndexPage';
import { BlogDetailPage } from './pages/BlogDetailPage';
import {
  ProductsPage,
  ProjectsPage,
  ContactPage,
  LegalPage,
  NotFoundPage,
} from './pages/CatalogProjectsPages';

import { StickyFloatingButtons } from './components/common/StickyFloatingButtons';
import { FreeInspectionPopup } from './components/common/FreeInspectionPopup';
import { ExitIntentModal } from './components/common/ExitIntentModal';
import { ServiceDetailModal } from './components/common/ServiceDetailModal';
import { ProductDetailModal } from './components/common/ProductDetailModal';
import { BlogDetailModal } from './components/common/BlogDetailModal';
import { LightboxModal } from './components/common/LightboxModal';
import { ScrollToTop } from './components/common/ScrollToTop';
import { NotificationToast } from './components/common/NotificationToast';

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
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about/" element={<AboutPage />} />
              <Route path="/about" element={<Navigate to="/about/" replace />} />

              <Route path="/services/" element={<ServicesIndexPage />} />
              <Route path="/services" element={<Navigate to="/services/" replace />} />

              {/* Canonical Service Pages */}
              {SEO_SERVICES.map((srv) => (
                <React.Fragment key={srv.id}>
                  <Route
                    path={srv.path}
                    element={<ServiceDetailPage serviceSlug={srv.slug} />}
                  />
                  <Route
                    path={`/${srv.slug}`}
                    element={<Navigate to={srv.path} replace />}
                  />
                </React.Fragment>
              ))}

              {/* Legacy /services/* redirects */}
              {Object.entries(LEGACY_SERVICE_REDIRECTS).map(([oldPath, targetPath]) => (
                <Route
                  key={oldPath}
                  path={oldPath}
                  element={<Navigate to={targetPath} replace />}
                />
              ))}

              {/* Priority Location Landing Pages */}
              <Route path="/cctv-installation-in-delhi/" element={<LocationLandingPage locationId="delhi" />} />
              <Route path="/cctv-installation-in-delhi" element={<Navigate to="/cctv-installation-in-delhi/" replace />} />
              <Route path="/cctv-installation-in-noida/" element={<LocationLandingPage locationId="noida" />} />
              <Route path="/cctv-installation-in-noida" element={<Navigate to="/cctv-installation-in-noida/" replace />} />
              <Route path="/cctv-installation-in-greater-noida/" element={<LocationLandingPage locationId="greater-noida" />} />
              <Route path="/cctv-installation-in-greater-noida" element={<Navigate to="/cctv-installation-in-greater-noida/" replace />} />
              <Route path="/cctv-installation-in-ghaziabad/" element={<LocationLandingPage locationId="ghaziabad" />} />
              <Route path="/cctv-installation-in-ghaziabad" element={<Navigate to="/cctv-installation-in-ghaziabad/" replace />} />
              <Route path="/cctv-installation-in-gurugram/" element={<LocationLandingPage locationId="gurugram" />} />
              <Route path="/cctv-installation-in-gurugram" element={<Navigate to="/cctv-installation-in-gurugram/" replace />} />
              <Route path="/cctv-installation-in-faridabad/" element={<LocationLandingPage locationId="faridabad" />} />
              <Route path="/cctv-installation-in-faridabad" element={<Navigate to="/cctv-installation-in-faridabad/" replace />} />

              {/* Catalog, Projects, Blog, Contact, Legal */}
              <Route path="/products/" element={<ProductsPage />} />
              <Route path="/products" element={<Navigate to="/products/" replace />} />
              <Route path="/projects/" element={<ProjectsPage />} />
              <Route path="/projects" element={<Navigate to="/projects/" replace />} />
              <Route path="/blog/" element={<BlogIndexPage />} />
              <Route path="/blog" element={<Navigate to="/blog/" replace />} />
              <Route path="/blog/:slug/" element={<BlogDetailPage />} />
              <Route path="/blog/:slug" element={<BlogDetailPage />} />

              {/* Root-level SEO Blog / Guide Pages */}
              {blogsData
                .filter((blog) => blog.path)
                .map((blog) => {
                  const canonicalBlogPath = getBlogPath(blog);
                  const noSlashPath = canonicalBlogPath.replace(/\/+$/, '');
                  return (
                    <React.Fragment key={blog.id}>
                      <Route
                        path={canonicalBlogPath}
                        element={<BlogDetailPage blogSlug={blog.slug} />}
                      />
                      <Route
                        path={noSlashPath}
                        element={<Navigate to={canonicalBlogPath} replace />}
                      />
                    </React.Fragment>
                  );
                })}
              <Route path="/contact/" element={<ContactPage />} />
              <Route path="/contact" element={<Navigate to="/contact/" replace />} />
              <Route path="/privacy-policy/" element={<LegalPage type="privacy" />} />
              <Route path="/privacy-policy" element={<Navigate to="/privacy-policy/" replace />} />
              <Route path="/terms-of-service/" element={<LegalPage type="terms" />} />
              <Route path="/terms-of-service" element={<Navigate to="/terms-of-service/" replace />} />

              {/* 404 Catch-all */}
              <Route path="/404" element={<NotFoundPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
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
