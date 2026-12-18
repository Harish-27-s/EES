import React, { useEffect, useState } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import { ChevronRight, X } from 'lucide-react';
import { DivisionId, EngineeringService, SERVICE_DIVISIONS } from '../data/services';
import { SafeImage } from './SafeImage';
import { DIVISION_FULLSCREEN_THEMES, ServiceCard } from './ServiceCard';
import { ServiceDetailModal } from './ServiceDetailModal';

interface ServiceDivisionSelectorProps {
  scopeId?: string;
  activeDivision: DivisionId | null;
  onSelectDivision: (id: DivisionId | null) => void;
  onEnquire: (divisionId: DivisionId, serviceName: string) => void;
}

const DIVISION_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const ServiceDivisionSelector: React.FC<ServiceDivisionSelectorProps> = ({
  scopeId = 'divisions',
  activeDivision,
  onSelectDivision,
  onEnquire,
}) => {
  const [selectedService, setSelectedService] = useState<EngineeringService | null>(null);

  const expandedDivision = SERVICE_DIVISIONS.find((d) => d.id === activeDivision) ?? null;
  const activeTheme = expandedDivision ? DIVISION_FULLSCREEN_THEMES[expandedDivision.id] : null;

  // Clear selected service if parent division changes or closes
  useEffect(() => {
    setSelectedService(null);
  }, [activeDivision]);

  // Body scroll lock while full-screen division is open
  useEffect(() => {
    if (!expandedDivision) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [expandedDivision]);

  // Layered Escape key handling: close service detail first, then division
  useEffect(() => {
    if (!expandedDivision) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (selectedService) {
        setSelectedService(null);
      } else {
        onSelectDivision(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [expandedDivision, selectedService, onSelectDivision]);

  return (
    <LayoutGroup id={scopeId}>
      {/* Three circular division selectors */}
      <div
        className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-6 lg:gap-10 max-w-5xl mx-auto"
        role="group"
        aria-label="Engineering service divisions"
      >
        {SERVICE_DIVISIONS.map((division) => {
          const isExpanded = activeDivision === division.id;
          const anotherIsExpanded = activeDivision !== null && !isExpanded;

          return (
            <motion.div
              key={division.id}
              animate={{
                opacity: anotherIsExpanded ? 0 : 1,
                scale: anotherIsExpanded ? 0.92 : 1,
              }}
              transition={{ duration: 0.35, ease: DIVISION_EASE }}
              className="flex flex-col items-center text-center"
              style={{ pointerEvents: activeDivision !== null ? 'none' : 'auto' }}
            >
              <button
                type="button"
                onClick={() => onSelectDivision(division.id)}
                aria-expanded={isExpanded}
                className="group flex flex-col items-center text-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#701B38] rounded-sm p-2"
              >
                {!isExpanded ? (
                  <motion.div
                    layoutId={`division-shell-${division.id}`}
                    transition={{ layout: { duration: 0.72, ease: DIVISION_EASE } }}
                    style={{ borderRadius: 9999 }}
                    className="relative w-44 h-44 sm:w-48 sm:h-48 lg:w-56 lg:h-56 overflow-hidden ring-1 ring-[#DAD5CF] group-hover:ring-2 group-hover:ring-[#B18A45] shadow-md group-hover:shadow-xl transition-shadow duration-300"
                  >
                    <motion.div
                      layoutId={`division-image-${division.id}`}
                      transition={{ layout: { duration: 0.72, ease: DIVISION_EASE } }}
                      className="w-full h-full"
                    >
                      <SafeImage
                        src={division.circleImage}
                        alt={division.circleImageAlt}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </motion.div>

                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-b from-[#20252B]/60 via-[#20252B]/55 to-[#20252B]/75 group-hover:from-[#20252B]/50 group-hover:to-[#20252B]/65 transition-colors duration-300"
                    />

                    <div className="absolute inset-0 flex flex-col items-center justify-center p-4">
                      <span className="text-xs font-bold tracking-[0.2em] text-[#D7B472] mb-1">
                        {division.number}
                      </span>
                      <span className="font-serif text-lg sm:text-xl font-semibold text-white leading-tight">
                        {division.shortLabel}
                      </span>
                      <span className="mt-2.5 inline-flex items-center gap-1 text-[11px] font-semibold text-white/90">
                        <span>Explore Division</span>
                        <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                      </span>
                    </div>
                  </motion.div>
                ) : (
                  /* Layout placeholder preserves exact grid geometry when circle expands */
                  <div
                    aria-hidden="true"
                    className="w-44 h-44 sm:w-48 sm:h-48 lg:w-56 lg:h-56 rounded-full opacity-0"
                  />
                )}

                <div className="mt-4">
                  <p className="text-xs font-semibold text-[#701B38]">
                    Division {division.number} · {division.themeName}
                  </p>
                  <h3 className="mt-1 font-serif text-lg font-semibold text-[#20252B] group-hover:text-[#701B38] transition-colors">
                    {division.name}
                  </h3>
                  <p className="mt-1 text-xs text-[#58616B]">
                    {division.services.length} engineering services
                  </p>
                </div>
              </button>
            </motion.div>
          );
        })}
      </div>

      {/* Full-Screen Expanded Division Panel */}
      <AnimatePresence>
        {expandedDivision && activeTheme && (
          <motion.div
            key={`division-panel-${expandedDivision.id}`}
            layoutId={`division-shell-${expandedDivision.id}`}
            transition={{
              layout: { duration: 0.72, ease: DIVISION_EASE },
              opacity: { duration: 0.3, ease: DIVISION_EASE },
            }}
            style={
              {
                backgroundColor: activeTheme.bgHex,
                color: activeTheme.primaryTextHex,
                borderRadius: 0,
                '--div-accent': activeTheme.accentHex,
                '--div-deep': activeTheme.deepAccentHex,
                '--div-soft': activeTheme.softSurfaceHex,
                '--div-border': activeTheme.borderHex,
              } as React.CSSProperties
            }
            role="dialog"
            aria-modal="true"
            aria-labelledby={`expanded-division-title-${expandedDivision.id}`}
            className="fixed top-[65px] lg:top-[73px] inset-x-0 bottom-0 z-[35] flex flex-col overflow-hidden"
          >
            {/* Top sticky control bar */}
            <motion.header
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, delay: 0.15, ease: DIVISION_EASE }}
              style={{
                backgroundColor: activeTheme.bgHex,
                borderColor: activeTheme.borderHex,
              }}
              className="shrink-0 z-20 border-b"
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
                <div className="min-w-0 flex items-center gap-3">
                  <span
                    className="text-xs font-semibold tracking-[0.2em] tabular-nums"
                    style={{ color: activeTheme.accentHex }}
                  >
                    {expandedDivision.number}
                  </span>
                  <span aria-hidden="true" style={{ color: activeTheme.borderHex }}>
                    /
                  </span>
                  <span
                    className="font-serif text-base sm:text-lg font-semibold truncate"
                    style={{ color: activeTheme.headingHex }}
                  >
                    {expandedDivision.name}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectDivision(null)}
                  aria-label="Close division view"
                  style={{
                    backgroundColor: activeTheme.surfaceHex,
                    borderColor: activeTheme.borderHex,
                    color: activeTheme.headingHex,
                  }}
                  className={`min-h-[44px] inline-flex items-center gap-2 px-4 py-2 border hover:border-[color:var(--div-accent)] hover:bg-[color:var(--div-soft)] text-xs sm:text-sm font-semibold rounded-sm shadow-[0_1px_3px_rgba(32,37,43,0.06)] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 ${activeTheme.ringClass}`}
                >
                  <X
                    className="w-4 h-4"
                    style={{ color: activeTheme.accentHex }}
                    aria-hidden="true"
                  />
                  <span>Close</span>
                </button>
              </div>
            </motion.header>

            {/* Scrollable body inside expanded division */}
            <div className="flex-1 overflow-y-auto overscroll-contain pb-[max(2rem,env(safe-area-inset-bottom))]">
              {/* Top Hero Area preserving the circle's original image prominently */}
              <div
                style={{ borderColor: activeTheme.borderHex }}
                className="relative overflow-hidden border-b"
              >
                <motion.div
                  layoutId={`division-image-${expandedDivision.id}`}
                  transition={{ layout: { duration: 0.72, ease: DIVISION_EASE } }}
                  className="absolute inset-0 lg:left-[34%] overflow-hidden"
                >
                  <SafeImage
                    src={expandedDivision.circleImage}
                    alt={expandedDivision.circleImageAlt}
                    loading="eager"
                    className="w-full h-full object-cover scale-[1.02]"
                  />
                </motion.div>

                {/* Restrained asymmetric light scrim preserving vivid right-side photography & sharp text contrast on left */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 lg:hidden"
                  style={{
                    background: `linear-gradient(180deg, ${activeTheme.bgHex}EB 0%, ${activeTheme.bgHex}D8 55%, ${activeTheme.bgHex}F5 100%)`,
                  }}
                />
                <div
                  aria-hidden="true"
                  className="hidden lg:block absolute inset-0"
                  style={{
                    background: `linear-gradient(95deg, ${activeTheme.bgHex} 0%, ${activeTheme.bgHex}FA 36%, ${activeTheme.bgHex}CC 54%, ${activeTheme.bgHex}42 78%, ${activeTheme.bgHex}18 100%)`,
                  }}
                />

                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.4, delay: 0.24, ease: DIVISION_EASE }}
                  className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16"
                >
                  <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                    <div className="max-w-2xl">
                      <div className="flex items-center gap-3">
                        <span
                          aria-hidden="true"
                          className="w-8 h-[1.5px] shrink-0"
                          style={{ backgroundColor: activeTheme.premiumAccentHex }}
                        />
                        <p
                          className="text-xs font-semibold uppercase tracking-[0.18em]"
                          style={{ color: activeTheme.accentHex }}
                        >
                          Division {expandedDivision.number} · {expandedDivision.themeName}
                        </p>
                      </div>
                      <h2
                        id={`expanded-division-title-${expandedDivision.id}`}
                        className="mt-2.5 font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight"
                        style={{ color: activeTheme.headingHex }}
                      >
                        {expandedDivision.name}
                      </h2>
                      <p
                        className="mt-4 text-sm sm:text-base lg:text-lg leading-relaxed"
                        style={{ color: activeTheme.secondaryTextHex }}
                      >
                        {expandedDivision.summary}
                      </p>
                    </div>

                    <div
                      style={{
                        backgroundColor: activeTheme.softSurfaceHex,
                        borderColor: activeTheme.borderHex,
                      }}
                      className="shrink-0 border px-5 py-4 rounded-sm shadow-[0_6px_18px_rgba(32,37,43,0.08)]"
                    >
                      <div
                        className="w-7 h-[2px] mb-2"
                        style={{ backgroundColor: activeTheme.premiumAccentHex }}
                        aria-hidden="true"
                      />
                      <div
                        className="text-xs font-medium"
                        style={{ color: activeTheme.secondaryTextHex }}
                      >
                        Confirmed Division Scope
                      </div>
                      <div
                        className="mt-0.5 font-serif text-xl font-semibold tabular-nums"
                        style={{ color: activeTheme.headingHex }}
                      >
                        {expandedDivision.services.length} Engineering Services
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Main Area: Responsive grid of white image-based Service Cards */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.42, delay: 0.3, ease: DIVISION_EASE }}
                className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-9 sm:py-12"
              >
                <div className="mb-6 flex items-center justify-between gap-4">
                  <p
                    className="text-xs sm:text-sm"
                    style={{ color: activeTheme.secondaryTextHex }}
                  >
                    Select any service card below to open its full engineering scope and
                    deliverables.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {expandedDivision.services.map((service) => (
                    <ServiceCard
                      key={service.id}
                      service={service}
                      divisionName={expandedDivision.name}
                      theme={activeTheme}
                      isDimmed={selectedService !== null && selectedService.id !== service.id}
                      onSelect={setSelectedService}
                    />
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Layered Enlarged Service Detail Panel (Light editorial service information view) */}
            <ServiceDetailModal
              service={selectedService}
              division={expandedDivision}
              layoutIdPrefix="service-"
              onClose={() => setSelectedService(null)}
              onEnquire={onEnquire}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </LayoutGroup>
  );
};
