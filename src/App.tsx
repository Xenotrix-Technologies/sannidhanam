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

export const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<PageRoute>('home');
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

  // Sync with window.location.hash for deep linking & back/forward support
  useEffect(() => {
    const handleHashChange = () => {
      const rawHash = window.location.hash;
      if (!rawHash) return;

      const clean = rawHash.replace(/^#\/?/, '');
      const parts = clean.split(/[#/]/).filter(Boolean);
      const routeCandidate = parts[0] as PageRoute;
      const sectionId = parts[1];

      const validRoutes: PageRoute[] = ['home', 'about', 'services', 'water-supply', 'machinery', 'projects', 'contact'];
      if (validRoutes.includes(routeCandidate)) {
        setCurrentPage(routeCandidate);
        if (sectionId) {
          scrollToSection(sectionId);
        }
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Dynamic SEO Page Title & Meta Description update
  useEffect(() => {
    const metaTitles: Record<PageRoute, string> = {
      home: 'Sannidhanam Earth Movers & Traders | Water Supply, Skid Machine Hire, Red Soil Supply & Heavy Equipment',
      about: 'About Us | Sannidhanam Earth Movers & Traders - 15+ Years Excellence in Thrissur, Kerala',
      services: 'Services | Red Soil Supply, Skid Machine Hire, Water Supply, Excavation & Quarry Materials',
      'water-supply': 'Water Supply Services | Construction Water & Drinking Water Tanker Delivery - Sannidhanam Traders',
      machinery: 'Heavy Machinery Fleet | JCB 3DX, Hitachi Excavators, Rock Breakers & Dozers for Rent',
      projects: 'Project Portfolio & Work Gallery | Sannidhanam Earth Movers Thrissur, Kerala',
      contact: 'Contact Sannidhanam Earth Movers & Traders | SM Junction, Thrissur, Kerala - Call +91 9496697937'
    };

    const metaDescriptions: Record<PageRoute, string> = {
      home: 'Sannidhanam Earth Movers & Sannidhanam Traders - Construction & Drinking Water Supply, Skid Machine Available for Hire, Bulk Red Soil Supply, JCB/excavator hire, and building materials. Call +91 9496697937.',
      about: 'Discover our 15+ years of operational excellence in earthmoving, certified equipment operators, water delivery services, and company-owned heavy machinery fleet based in Thrissur, Kerala.',
      services: 'Specialized earthmoving, precision excavation, construction water supply, drinking water supply, skid machine hire, bulk red soil supply for construction and landscaping, and quarry materials.',
      'water-supply': 'Dependable construction water supply and clean drinking water tanker services by Sannidhanam Traders. Bulk water delivery for building sites, homes, offices & events.',
      machinery: 'Explore our modern fleet of JCB 3DX EcoMAX, Hitachi ZX210 heavy excavators, mini excavators, skid machines, rock breakers, and 10-wheel tipper dump trucks for hire.',
      projects: 'View our completed earthmoving, land clearing, basement excavation, and infrastructure supply projects across Thrissur and Central Kerala.',
      contact: 'Get in touch with Sannidhanam Earth Movers & Traders at Moorthys Complex, SM Junction, Thrissur for machinery hire, red soil supply, building materials, or water supply. Call +91 9496697937 / +91 9846882822.'
    };

    document.title = metaTitles[currentPage] || metaTitles.home;
    const metaDescTag = document.querySelector('meta[name="description"]');
    if (metaDescTag) {
      metaDescTag.setAttribute('content', metaDescriptions[currentPage] || metaDescriptions.home);
    }
  }, [currentPage]);

  const handleNavigate = (page: PageRoute, targetSectionId?: string) => {
    setCurrentPage(page);
    if (targetSectionId) {
      window.location.hash = `#/${page}#${targetSectionId}`;
      scrollToSection(targetSectionId);
    } else {
      window.location.hash = `#/${page}`;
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

