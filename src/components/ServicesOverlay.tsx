import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { DivisionId, SERVICE_DIVISIONS } from '../data/services';
import { PageRoute } from '../data/navigation';
import { SafeImage } from './SafeImage';
import { ServiceDivisionSelector } from './ServiceDivisionSelector';

interface ServicesOverlayProps {
  isOpen: boolean;
  activeDivision: DivisionId | null;
  directDivisionEntry: boolean;
  returnRouteLabel: string;
  onSelectDivision: (divisionId: DivisionId | null) => void;
  onClose: () => void;
  onNavigate: (route: PageRoute) => void;
  onOpenQuote: (prefill?: { divisionId?: DivisionId; serviceName?: string }) => void;
}

const OVERLAY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const ServicesOverlay: React.FC<ServicesOverlayProps> = ({
  isOpen,
  activeDivision,
  directDivisionEntry,
  returnRouteLabel,
  onSelectDivision,
  onClose,
  onNavigate,
  onOpenQuote,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || activeDivision !== null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, activeDivision, onClose]);

  const handleDivisionChange = (id: DivisionId | null) => {
    if (id === null && directDivisionEntry) {
      onClose();
      return;
    }
    onSelectDivision(id);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="services-fullscreen-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: OVERLAY_EASE }}
          role="dialog"
          aria-modal="true"
          aria-label="Comprehensive Engineering Services"
          className="fixed top-[65px] lg:top-[73px] inset-x-0 bottom-0 z-[35] bg-[#F5F2EE] flex flex-col overflow-hidden"
        >
          {/* Sticky Services Bar with Close returning to previous page */}
          <div className="shrink-0 bg-[#FFFFFF] border-b border-[#DAD5CF]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-4">
              <div className="min-w-0 flex items-center gap-2.5">
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#701B38] shrink-0">
                  Services
                </span>
                <span className="text-[#DAD5CF]" aria-hidden="true">
                  /
                </span>
                <span className="font-serif text-sm sm:text-base font-semibold text-[#20252B] truncate">
                  Three Engineering Divisions ·{' '}
                  {SERVICE_DIVISIONS.reduce((acc, d) => acc + d.services.length, 0)} Core Services
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label={`Close Services and return to ${returnRouteLabel}`}
                className="min-h-[40px] inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#F5F2EE] hover:bg-[#FAF6EF] border border-[#DAD5CF] hover:border-[#701B38] text-xs sm:text-sm font-semibold text-[#20252B] rounded-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#701B38]"
              >
                <X className="w-4 h-4 text-[#701B38]" aria-hidden="true" />
                <span>Close</span>
              </button>
            </div>
          </div>

          {/* Scrollable Full-Screen Services Body */}
          <div className="flex-1 overflow-y-auto overscroll-contain flex flex-col justify-between pb-[max(1.5rem,env(safe-area-inset-bottom))]">
            {/* Compact Full-Width Architectural Banner */}
            <section className="relative bg-[#20252B] text-white overflow-hidden shrink-0">
              <div className="absolute inset-0">
                <SafeImage
                  src="/src/assets/images/division_pool_engineering_1797582646069.jpg"
                  alt="Resort swimming pool engineering and civil development showcase"
                  loading="eager"
                  className="w-full h-full object-cover opacity-35"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-r from-[#20252B]/95 via-[#701B38]/65 to-[#20252B]/80"
                />
              </div>

              <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-12">
                <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#D7B472] mb-2">
                  Specialised Engineering Capabilities
                </p>
                <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight max-w-3xl">
                  Comprehensive Engineering Services
                </h1>
                <p className="mt-2.5 text-sm sm:text-base text-white/85 max-w-2xl leading-relaxed">
                  Select any division circle below to inspect its full scope across Swimming Pool
                  Engineering, Civil &amp; Subcontracting Works, and Pavement &amp; External Works.
                </p>
              </div>
            </section>

            {/* Three Circular Division Selectors */}
            <section className="flex-1 flex flex-col justify-center py-8 sm:py-12">
              <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <ServiceDivisionSelector
                  scopeId="services-overlay-divisions"
                  activeDivision={activeDivision}
                  onSelectDivision={handleDivisionChange}
                  onEnquire={(divisionId, serviceName) => onOpenQuote({ divisionId, serviceName })}
                />
              </div>
            </section>

            {/* Bottom Action Bar */}
            <section className="shrink-0 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pb-4">
              <div className="p-5 sm:p-6 bg-[#FFFFFF] border border-[#DAD5CF] rounded-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h2 className="font-serif text-lg sm:text-xl font-semibold text-[#20252B]">
                    Need Combined Multi-Division Contracting?
                  </h2>
                  <p className="mt-1 text-xs sm:text-sm text-[#58616B]">
                    Planning a project combining pool construction, waterproofing, civil works, or
                    external paving? Request a tailored quotation or use our indicative calculator.
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => onNavigate('calculators')}
                    className="min-h-[44px] px-5 py-2.5 border border-[#DAD5CF] text-sm font-semibold text-[#20252B] rounded-sm hover:border-[#701B38] hover:text-[#701B38] transition-colors whitespace-nowrap"
                  >
                    Open Cost Calculator
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenQuote()}
                    className="min-h-[44px] px-5 py-2.5 bg-[#701B38] text-white text-sm font-semibold rounded-sm hover:bg-[#56132A] transition-colors whitespace-nowrap"
                  >
                    Request a Quote
                  </button>
                </div>
              </div>
            </section>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
