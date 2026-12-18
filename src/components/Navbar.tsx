import React, { useState } from 'react';
import { Menu } from 'lucide-react';
import { NAV_ITEMS, PageRoute } from '../data/navigation';
import { EESLogo } from './EESLogo';
import { MobileNavigation } from './MobileNavigation';

interface NavbarProps {
  activeRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  onOpenQuote: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeRoute, onNavigate, onOpenQuote }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-40 bg-[#FFFFFF]/95 backdrop-blur-sm border-b border-[#DAD5CF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-[72px] flex items-center justify-between gap-4 lg:gap-8">
          {/* Zone 1: Brand wordmark */}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home');
            }}
            className="focus-visible:outline-2 focus-visible:outline-[#701B38] rounded-sm"
            aria-label="Emirates Engineering Services Home"
          >
            <EESLogo variant="dark" />
          </a>

          {/* Zone 2: Desktop navigation links */}
          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-6">
            {NAV_ITEMS.map((item) => {
              const isActive = activeRoute === item.id;
              return (
                <a
                  key={item.id}
                  href={item.path}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.id);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isActive
                      ? 'text-[#701B38] font-semibold'
                      : 'text-[#20252B] hover:text-[#701B38]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#701B38]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Primary CTA + Mobile Controls */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenQuote}
              className="hidden sm:inline-flex items-center justify-center min-h-[42px] px-4 lg:px-5 py-2 bg-[#701B38] text-white text-xs sm:text-sm font-semibold tracking-wide rounded-sm hover:bg-[#56132A] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#701B38]"
            >
              Request a Quote
            </button>

            <button
              type="button"
              onClick={onOpenQuote}
              className="sm:hidden inline-flex items-center justify-center min-h-[44px] px-3 py-2 bg-[#701B38] text-white text-xs font-semibold rounded-sm hover:bg-[#56132A] transition-colors whitespace-nowrap shrink-0"
            >
              Quote
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#20252B] hover:text-[#701B38] border border-[#DAD5CF] rounded-sm transition-colors"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>
      <div className="h-[65px] lg:h-[73px] shrink-0" aria-hidden="true" />

      <MobileNavigation
        isOpen={mobileOpen}
        activeRoute={activeRoute}
        onClose={() => setMobileOpen(false)}
        onNavigate={onNavigate}
        onOpenQuote={onOpenQuote}
      />
    </>
  );
};
