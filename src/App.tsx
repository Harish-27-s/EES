import React, { useEffect, useState } from 'react';
import { LayoutGroup, MotionConfig } from 'framer-motion';
import { NAV_ITEMS, PageRoute } from './data/navigation';
import { DivisionId } from './data/services';
import { ProjectItem } from './data/projects';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { QuoteButton } from './components/QuoteButton';
import { QuotePanel, QuotePrefill } from './components/QuotePanel';
import { ChatbotPanel } from './components/ChatbotPanel';
import { ProjectModal } from './components/ProjectModal';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { AMCPage } from './pages/AMCPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { CalculatorsPage } from './pages/CalculatorsPage';
import { ContactPage } from './pages/ContactPage';

function routeFromPathname(pathname: string): PageRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  const match = NAV_ITEMS.find((item) => item.path === clean);
  return match ? match.id : 'home';
}

export default function App() {
  const [activeRoute, setActiveRoute] = useState<PageRoute>(() =>
    routeFromPathname(window.location.pathname)
  );
  const [servicesInitialDivision, setServicesInitialDivision] = useState<DivisionId | null>(null);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [quotePrefill, setQuotePrefill] = useState<QuotePrefill | undefined>(undefined);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const handlePopState = () => {
      setActiveRoute(routeFromPathname(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleNavigate = (route: PageRoute, divisionId?: DivisionId) => {
    setChatOpen(false);
    setServicesInitialDivision(divisionId ?? null);
    const targetNav = NAV_ITEMS.find((item) => item.id === route);
    const targetPath = targetNav ? targetNav.path : '/';
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    setActiveRoute(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenQuote = (prefill?: QuotePrefill) => {
    setChatOpen(false);
    setQuotePrefill(prefill);
    setQuoteOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F5F2EE] text-[#20252B]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#701B38] focus:text-white focus:text-sm focus:font-semibold"
        >
          Skip to main content
        </a>

        <Navbar
          activeRoute={activeRoute}
          onNavigate={(route) => handleNavigate(route)}
          onOpenQuote={() => handleOpenQuote()}
        />

        <LayoutGroup id="app-projects">
          <main id="main-content" className="flex-1">
            {activeRoute === 'home' && (
              <HomePage
                onNavigate={handleNavigate}
                onOpenQuote={handleOpenQuote}
                onSelectProject={setSelectedProject}
              />
            )}
            {activeRoute === 'about' && (
              <AboutPage onNavigate={handleNavigate} onOpenQuote={() => handleOpenQuote()} />
            )}
            {activeRoute === 'services' && (
              <ServicesPage
                initialDivision={servicesInitialDivision}
                onClearInitialDivision={() => setServicesInitialDivision(null)}
                onNavigate={(route) => handleNavigate(route)}
                onOpenQuote={handleOpenQuote}
              />
            )}
            {activeRoute === 'amc' && <AMCPage onOpenQuote={handleOpenQuote} />}
            {activeRoute === 'projects' && (
              <ProjectsPage
                onSelectProject={setSelectedProject}
                onOpenQuote={() => handleOpenQuote()}
              />
            )}
            {activeRoute === 'calculators' && <CalculatorsPage onOpenQuote={handleOpenQuote} />}
            {activeRoute === 'contact' && <ContactPage onOpenQuote={() => handleOpenQuote()} />}
          </main>

          <Footer onNavigate={handleNavigate} onOpenQuote={() => handleOpenQuote()} />

          <QuoteButton
            onClick={() => setChatOpen((prev) => !prev)}
            isChatOpen={chatOpen}
          />

          <ChatbotPanel
            isOpen={chatOpen}
            onClose={() => setChatOpen(false)}
            onOpenQuote={handleOpenQuote}
            onNavigate={handleNavigate}
          />

          <QuotePanel
            isOpen={quoteOpen}
            prefill={quotePrefill}
            onClose={() => setQuoteOpen(false)}
          />

          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
            onEnquire={(divisionId, serviceName) => handleOpenQuote({ divisionId, serviceName })}
          />
        </LayoutGroup>
      </div>
    </MotionConfig>
  );
}
