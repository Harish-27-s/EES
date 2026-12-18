import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, Check } from 'lucide-react';
import { DivisionId, EngineeringService, ServiceDivision } from '../data/services';
import { DIVISION_FULLSCREEN_THEMES } from './ServiceCard';
import { ServiceVisual } from './ServiceVisual';

const MODAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface ServiceDetailModalProps {
  service: EngineeringService | null;
  division: ServiceDivision | null;
  layoutIdPrefix?: string;
  returnLabel?: string;
  zIndexClass?: string;
  onClose: () => void;
  onEnquire: (divisionId: DivisionId, serviceName: string) => void;
}

export const ServiceDetailModal: React.FC<ServiceDetailModalProps> = ({
  service,
  division,
  layoutIdPrefix = 'service-',
  returnLabel,
  zIndexClass = 'z-[45]',
  onClose,
  onEnquire,
}) => {
  const activeTheme = division ? DIVISION_FULLSCREEN_THEMES[division.id] : null;

  return (
    <AnimatePresence>
      {service && division && activeTheme && (
        <div
          className={`fixed inset-0 ${zIndexClass} flex items-center justify-center p-0 sm:p-4 lg:p-6`}
        >
          {/* Soft restrained backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: MODAL_EASE }}
            aria-hidden="true"
            onClick={onClose}
            className="absolute inset-0 bg-[#20252B]/50"
          />

          <motion.div
            key={`service-detail-${layoutIdPrefix}${service.id}`}
            layoutId={`${layoutIdPrefix}shell-${service.id}`}
            transition={{ layout: { duration: 0.56, ease: MODAL_EASE } }}
            style={
              {
                backgroundColor: activeTheme.bgHex,
                borderColor: activeTheme.borderHex,
                color: activeTheme.primaryTextHex,
                borderRadius: 4,
                '--div-accent': activeTheme.accentHex,
                '--div-deep': activeTheme.deepAccentHex,
                '--div-soft': activeTheme.softSurfaceHex,
              } as React.CSSProperties
            }
            role="dialog"
            aria-modal="true"
            aria-labelledby={`service-detail-title-${layoutIdPrefix}${service.id}`}
            className="relative z-10 w-full max-w-5xl h-full sm:h-auto sm:max-h-[92vh] border shadow-[0_24px_60px_rgba(32,37,43,0.22)] flex flex-col overflow-hidden"
          >
            {/* Header with Back button */}
            <div
              style={{
                backgroundColor: activeTheme.surfaceHex,
                borderColor: activeTheme.borderHex,
              }}
              className="shrink-0 px-4 sm:px-6 py-3 border-b flex items-center justify-between gap-4 pt-[max(0.75rem,env(safe-area-inset-top))]"
            >
              <button
                type="button"
                onClick={onClose}
                aria-label={returnLabel || `Back to ${division.name}`}
                style={{
                  backgroundColor: activeTheme.softSurfaceHex,
                  borderColor: activeTheme.borderHex,
                  color: activeTheme.headingHex,
                }}
                className={`min-h-[44px] inline-flex items-center gap-2 px-3.5 py-2 border hover:border-[color:var(--div-accent)] text-xs sm:text-sm font-semibold rounded-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 ${activeTheme.ringClass}`}
              >
                <ArrowLeft
                  className="w-4 h-4"
                  style={{ color: activeTheme.accentHex }}
                  aria-hidden="true"
                />
                <span>Back</span>
              </button>

              <div className="min-w-0 text-right">
                <p
                  className="text-[11px] font-semibold uppercase tracking-wider truncate"
                  style={{ color: activeTheme.accentHex }}
                >
                  {division.name} · Service {service.code}
                </p>
                <p
                  className="font-serif text-sm sm:text-base font-semibold truncate"
                  style={{ color: activeTheme.headingHex }}
                >
                  {service.name}
                </p>
              </div>
            </div>

            {/* Scrollable Detail Content */}
            <div className="flex-1 overflow-y-auto overscroll-contain pb-[max(1.5rem,env(safe-area-inset-bottom))]">
              {/* Prominent unobstructed hero image transitioning via layoutId */}
              <div
                style={{ borderColor: activeTheme.borderHex }}
                className="relative overflow-hidden border-b"
              >
                <motion.div
                  layoutId={`${layoutIdPrefix}image-${service.id}`}
                  transition={{ layout: { duration: 0.56, ease: MODAL_EASE } }}
                  className="w-full"
                >
                  <ServiceVisual
                    visual={service.visual}
                    title={service.name}
                    divisionId={service.divisionId}
                    containerClassName="h-44 sm:h-52 lg:h-56"
                    imageClassName="scale-[1.01]"
                  />
                </motion.div>
              </div>

              {/* Prominent dark service title band on white surface */}
              <div
                style={{
                  backgroundColor: activeTheme.surfaceHex,
                  borderColor: activeTheme.borderHex,
                }}
                className="px-5 sm:px-7 py-4 sm:py-5 border-b"
              >
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="w-7 h-[1.5px] shrink-0"
                    style={{ backgroundColor: activeTheme.premiumAccentHex }}
                  />
                  <p
                    className="text-xs font-semibold uppercase tracking-[0.16em]"
                    style={{ color: activeTheme.accentHex }}
                  >
                    Division {division.number} · {division.name}
                  </p>
                </div>
                <h3
                  id={`service-detail-title-${layoutIdPrefix}${service.id}`}
                  className="mt-1.5 font-serif text-2xl sm:text-3xl font-semibold tracking-tight"
                  style={{ color: activeTheme.headingHex }}
                >
                  {service.name}
                </h3>
              </div>

              {/* White content panels & division light info panel */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.34, delay: 0.16, ease: MODAL_EASE }}
                className="p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 lg:items-start gap-5 sm:gap-6"
              >
                <div className="lg:col-span-7 space-y-5">
                  {/* White panel: Overview & Scope */}
                  <div
                    style={{
                      backgroundColor: activeTheme.surfaceHex,
                      borderColor: activeTheme.borderHex,
                    }}
                    className="border rounded-sm p-5 sm:p-6 shadow-[0_2px_8px_rgba(32,37,43,0.04)] space-y-5"
                  >
                    <div>
                      <h4
                        className="text-xs font-semibold uppercase tracking-wider"
                        style={{ color: activeTheme.accentHex }}
                      >
                        Service Overview
                      </h4>
                      <p
                        className="mt-2 text-sm sm:text-base leading-relaxed"
                        style={{ color: activeTheme.primaryTextHex }}
                      >
                        {service.detailedDescription}
                      </p>
                    </div>

                    <div
                      style={{ borderColor: activeTheme.borderHex }}
                      className="pt-4 border-t"
                    >
                      <h4
                        className="text-xs font-semibold uppercase tracking-wider mb-3"
                        style={{ color: activeTheme.accentHex }}
                      >
                        Scope of Work
                      </h4>
                      <ul
                        className="space-y-2.5 text-sm"
                        style={{ color: activeTheme.primaryTextHex }}
                      >
                        {service.scopeOfWork.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <Check
                              className="w-4 h-4 shrink-0 mt-0.5"
                              style={{ color: activeTheme.accentHex }}
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* White panel: Key Activities & Deliverables */}
                  <div
                    style={{
                      backgroundColor: activeTheme.surfaceHex,
                      borderColor: activeTheme.borderHex,
                    }}
                    className="border rounded-sm p-5 sm:p-6 shadow-[0_2px_8px_rgba(32,37,43,0.04)] grid grid-cols-1 sm:grid-cols-2 gap-6"
                  >
                    <div>
                      <h4
                        className="text-xs font-semibold uppercase tracking-wider mb-2.5"
                        style={{ color: activeTheme.accentHex }}
                      >
                        Key Activities
                      </h4>
                      <ul
                        className="space-y-2 text-xs sm:text-sm leading-relaxed"
                        style={{ color: activeTheme.secondaryTextHex }}
                      >
                        {service.keyActivities.map((act) => (
                          <li key={act} className="flex items-start gap-2">
                            <span
                              aria-hidden="true"
                              className="font-bold"
                              style={{ color: activeTheme.accentHex }}
                            >
                              ·
                            </span>
                            <span>{act}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4
                        className="text-xs font-semibold uppercase tracking-wider mb-2.5"
                        style={{ color: activeTheme.accentHex }}
                      >
                        Deliverables
                      </h4>
                      <ul
                        className="space-y-2 text-xs sm:text-sm leading-relaxed"
                        style={{ color: activeTheme.secondaryTextHex }}
                      >
                        {service.deliverables.map((del) => (
                          <li key={del} className="flex items-start gap-2">
                            <span
                              aria-hidden="true"
                              className="font-bold"
                              style={{ color: activeTheme.accentHex }}
                            >
                              ·
                            </span>
                            <span>{del}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Division Light-Surface Technical Information Panel */}
                <div
                  style={{
                    backgroundColor: activeTheme.softSurfaceHex,
                    borderColor: activeTheme.borderHex,
                  }}
                  className="lg:col-span-5 border p-5 sm:p-6 rounded-sm shadow-[0_2px_8px_rgba(32,37,43,0.04)] flex flex-col justify-between space-y-5"
                >
                  <div className="space-y-4">
                    <div>
                      <div
                        className="w-8 h-[2px] mb-2.5"
                        style={{ backgroundColor: activeTheme.premiumAccentHex }}
                        aria-hidden="true"
                      />
                      <h4
                        className="font-serif text-xl font-semibold"
                        style={{ color: activeTheme.headingHex }}
                      >
                        Technical Coordination
                      </h4>
                    </div>
                    <dl className="space-y-3 text-sm">
                      <div
                        style={{ borderColor: activeTheme.borderHex }}
                        className="border-b pb-2.5"
                      >
                        <dt
                          className="text-xs font-medium"
                          style={{ color: activeTheme.secondaryTextHex }}
                        >
                          Engineering Division
                        </dt>
                        <dd
                          className="font-semibold mt-0.5"
                          style={{ color: activeTheme.primaryTextHex }}
                        >
                          {division.number} — {division.name}
                        </dd>
                      </div>
                      <div
                        style={{ borderColor: activeTheme.borderHex }}
                        className="border-b pb-2.5"
                      >
                        <dt
                          className="text-xs font-medium"
                          style={{ color: activeTheme.secondaryTextHex }}
                        >
                          Service Classification
                        </dt>
                        <dd
                          className="font-semibold mt-0.5"
                          style={{ color: activeTheme.primaryTextHex }}
                        >
                          Service {service.code} · {service.name}
                        </dd>
                      </div>
                      <div>
                        <dt
                          className="text-xs font-medium"
                          style={{ color: activeTheme.secondaryTextHex }}
                        >
                          Service Coverage
                        </dt>
                        <dd
                          className="font-semibold mt-0.5"
                          style={{ color: activeTheme.primaryTextHex }}
                        >
                          UAE-wide site assessment &amp; technical coordination
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="space-y-2.5">
                    <button
                      type="button"
                      onClick={() => onEnquire(service.divisionId, service.name)}
                      className={`w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 bg-[color:var(--div-accent)] hover:bg-[color:var(--div-deep)] text-white text-sm font-semibold rounded-sm shadow-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${activeTheme.ringClass}`}
                    >
                      <span>Request an Enquiry</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={onClose}
                      style={{
                        backgroundColor: activeTheme.surfaceHex,
                        borderColor: activeTheme.borderHex,
                        color: activeTheme.headingHex,
                      }}
                      className={`w-full min-h-[44px] px-4 py-2.5 border hover:border-[color:var(--div-accent)] text-xs sm:text-sm font-semibold rounded-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${activeTheme.ringClass}`}
                    >
                      {returnLabel ?? `Return to ${division.shortLabel}`}
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
