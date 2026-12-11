import React, { useState, useEffect } from 'react';
import { Header } from './components/common/Header';
import { Footer } from './components/common/Footer';
import { FloatingActions } from './components/common/FloatingActions';
import { QuoteModal } from './components/common/QuoteModal';
import { ImageLightbox } from './components/common/ImageLightbox';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { WaterSupplyPage } from './pages/WaterSupplyPage';
import { MachineryPage } from './pages/MachineryPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ContactPage } from './pages/ContactPage';
import { PageRoute, ProjectItem } from './types';
import {
  ROUTE_SEO,
  getRouteHref,
  resolveRouteFromLocation,
} from './utils/routes';

interface AppProps {
  initialPage?: PageRoute;
}

export const App: React.FC<AppProps> = ({ initialPage = 'home' }) => {
  const [currentPage, setCurrentPage] = useState<PageRoute>(initialPage);
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [prefilledService, setPrefilledService] = useState<string | undefined>();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const scrollToSection = (sectionId: string) => {
    setTimeout(() => {
      const elem = document.getElementById(sectionId);
      if (elem) {
        elem.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 150);
  };

  // Sync with browser History API URLs (and upgrade legacy #/ hash links)
  useEffect(() => {
    const syncFromLocation = () => {
      const resolved = resolveRouteFromLocation(window.location.pathname, window.location.hash);
      setCurrentPage(resolved.page);

      if (resolved.shouldReplaceLegacyHash) {
        const cleanHref = getRouteHref(resolved.page, resolved.sectionId);
        window.history.replaceState({}, '', cleanHref);
      }

      if (resolved.sectionId) {
        scrollToSection(resolved.sectionId);
      }
    };

    syncFromLocation();
    window.addEventListener('popstate', syncFromLocation);
    window.addEventListener('hashchange', syncFromLocation);
    return () => {
      window.removeEventListener('popstate', syncFromLocation);
      window.removeEventListener('hashchange', syncFromLocation);
    };
  }, []);

  // Dynamic SEO Page Title, Description, Canonical & OpenGraph Meta update
  useEffect(() => {
    const seo = ROUTE_SEO[currentPage] || ROUTE_SEO.home;
    document.title = seo.title;

    const updateMeta = (selector: string, attr: 'content' | 'href', val: string) => {
      const tag = document.querySelector(selector);
      if (tag) tag.setAttribute(attr, val);
    };

    updateMeta('meta[name="description"]', 'content', seo.description);
    updateMeta('link[rel="canonical"]', 'href', seo.canonicalUrl);
    updateMeta('meta[property="og:url"]', 'content', seo.canonicalUrl);
    updateMeta('meta[property="og:title"]', 'content', seo.title);
    updateMeta('meta[property="og:description"]', 'content', seo.description);
    updateMeta('meta[name="twitter:title"]', 'content', seo.title);
    updateMeta('meta[name="twitter:description"]', 'content', seo.description);
  }, [currentPage]);

  const handleNavigate = (page: PageRoute, targetSectionId?: string) => {
    setCurrentPage(page);
    const nextUrl = getRouteHref(page, targetSectionId);
    if (window.location.pathname + window.location.hash !== nextUrl) {
      window.history.pushState({}, '', nextUrl);
    }

    if (targetSectionId) {
      scrollToSection(targetSectionId);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleOpenQuoteModal = (initialServiceOrMachine?: string) => {
    setPrefilledService(initialServiceOrMachine);
    setQuoteModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-charcoal-50 text-charcoal-500 font-sans selection:bg-yellow selection:text-charcoal-900">
      {/* Sticky Header with Navigation & Brand Logo */}
      <Header
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onOpenQuoteModal={handleOpenQuoteModal}
      />

      {/* Main Page View */}
      <main className="flex-grow">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={handleNavigate}
            onOpenQuoteModal={handleOpenQuoteModal}
            onSelectProject={setSelectedProject}
          />
        )}
        {currentPage === 'about' && (
          <AboutPage
            onNavigate={handleNavigate}
            onOpenQuoteModal={() => handleOpenQuoteModal()}
          />
        )}
        {currentPage === 'services' && (
          <ServicesPage
            onOpenQuoteModal={handleOpenQuoteModal}
          />
        )}
        {currentPage === 'water-supply' && (
          <WaterSupplyPage
            onOpenQuoteModal={handleOpenQuoteModal}
          />
        )}
        {currentPage === 'machinery' && (
          <MachineryPage
            onOpenQuoteModal={handleOpenQuoteModal}
          />
        )}
        {currentPage === 'projects' && (
          <ProjectsPage
            onSelectProject={setSelectedProject}
            onOpenQuoteModal={() => handleOpenQuoteModal()}
          />
        )}
        {currentPage === 'contact' && (
          <ContactPage />
        )}
      </main>

      {/* Rich Industrial Footer */}
      <Footer
        onNavigate={handleNavigate}
        onOpenQuoteModal={handleOpenQuoteModal}
      />

      {/* Persistent Floating Quick Actions (WhatsApp, Click-to-call, Back to Top) */}
      <FloatingActions />

      {/* Interactive Free Quote / Booking Modal */}
      <QuoteModal
        isOpen={quoteModalOpen}
        onClose={() => setQuoteModalOpen(false)}
        initialServiceOrMachine={prefilledService}
      />

      {/* Project Lightbox Modal */}
      <ImageLightbox
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
};

export default App;

