import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { DivisionId, SERVICE_DIVISIONS } from '../data/services';
import { PageRoute } from '../data/navigation';
import { SafeImage } from '../components/SafeImage';
import { ServiceDivisionSelector } from '../components/ServiceDivisionSelector';

interface ServicesPageProps {
  initialDivision?: DivisionId | null;
  onClearInitialDivision?: () => void;
  onNavigate: (route: PageRoute) => void;
  onOpenQuote: (prefill?: { divisionId?: DivisionId; serviceName?: string }) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({
  initialDivision = null,
  onClearInitialDivision,
  onNavigate,
  onOpenQuote,
}) => {
  const [activeDivision, setActiveDivision] = useState<DivisionId | null>(initialDivision);

  useEffect(() => {
    setActiveDivision(initialDivision);
  }, [initialDivision]);

  const handleSelectDivision = (id: DivisionId | null) => {
    setActiveDivision(id);
    if (id === null && onClearInitialDivision) {
      onClearInitialDivision();
    }
  };

  return (
    <div className="min-h-[calc(100dvh-65px)] lg:min-h-[calc(100dvh-73px)] bg-[#F5F2EE] flex flex-col justify-between">
      {/* Top Bar */}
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
            onClick={() => onNavigate('home')}
            aria-label="Close Services and return to Home"
            className="min-h-[40px] inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#F5F2EE] hover:bg-[#FAF6EF] border border-[#DAD5CF] hover:border-[#701B38] text-xs sm:text-sm font-semibold text-[#20252B] rounded-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#701B38]"
          >
            <X className="w-4 h-4 text-[#701B38]" aria-hidden="true" />
            <span>Close</span>
          </button>
        </div>
      </div>

      {/* Compact Architectural Hero */}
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

      {/* Interactive Circular Division Selector */}
      <section className="flex-1 flex flex-col justify-center py-8 sm:py-12">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ServiceDivisionSelector
            scopeId="services-divisions"
            activeDivision={activeDivision}
            onSelectDivision={handleSelectDivision}
            onEnquire={(divisionId, serviceName) => onOpenQuote({ divisionId, serviceName })}
          />

          <div className="mt-10 p-5 sm:p-6 bg-[#FFFFFF] border border-[#DAD5CF] rounded-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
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
        </div>
      </section>
    </div>
  );
};

