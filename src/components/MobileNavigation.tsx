import React, { useEffect } from 'react';
import { X, ArrowUpRight } from 'lucide-react';
import { NAV_ITEMS, PageRoute } from '../data/navigation';
import { EESLogo } from './EESLogo';

interface MobileNavigationProps {
  isOpen: boolean;
  activeRoute: PageRoute;
  onClose: () => void;
  onNavigate: (route: PageRoute) => void;
  onOpenQuote: () => void;
}

export const MobileNavigation: React.FC<MobileNavigationProps> = ({
  isOpen,
  activeRoute,
  onClose,
  onNavigate,
  onOpenQuote,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 lg:hidden flex flex-col bg-[#20252B]/60 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation"
    >
      <div className="bg-[#FFFFFF] w-full max-w-md ml-auto h-full flex flex-col justify-between border-l border-[#DAD5CF] shadow-2xl animate-panel-enter">
        <div>
          <div className="flex items-center justify-between px-5 py-4 border-b border-[#DAD5CF]">
            <EESLogo variant="dark" compact />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="inline-flex items-center justify-center w-11 h-11 text-[#20252B] hover:text-[#701B38] border border-[#DAD5CF] rounded-sm focus-visible:outline-2 focus-visible:outline-[#701B38]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav aria-label="Mobile primary navigation" className="px-5 py-6">
            <ul className="divide-y divide-[#DAD5CF]/70">
              {NAV_ITEMS.map((item) => {
                const isActive = activeRoute === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={item.path}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(item.id);
                        onClose();
                      }}
                      className={`flex items-center justify-between min-h-[48px] py-3 text-base font-medium transition-colors ${
                        isActive
                          ? 'text-[#701B38] font-semibold'
                          : 'text-[#20252B] hover:text-[#701B38]'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="text-xs font-semibold text-[#B18A45]">Active</span>
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        <div className="p-5 border-t border-[#DAD5CF] bg-[#F5F2EE]">
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenQuote();
            }}
            className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#701B38] text-white text-sm font-semibold tracking-wide rounded-sm hover:bg-[#56132A] transition-colors"
          >
            <span>Request a Quote</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </button>
          <p className="mt-3 text-xs text-[#58616B] text-center">
            Pool Engineering · Civil Works · Pavement &amp; External Works
          </p>
        </div>
      </div>
    </div>
  );
};
