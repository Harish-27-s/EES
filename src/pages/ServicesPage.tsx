import React, { useEffect, useState } from 'react';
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
    <div>
      {/* Hero */}
      <section className="relative bg-[#20252B] text-white overflow-hidden">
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

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#D7B472] mb-3">
            Three Engineering Divisions ·{' '}
            {SERVICE_DIVISIONS.reduce((acc, d) => acc + d.services.length, 0)} Core Services
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight max-w-3xl">
            Comprehensive Engineering Services
          </h1>
          <p className="mt-4 text-base sm:text-lg text-white/85 max-w-2xl leading-relaxed">
            Explore our complete scope across Swimming Pool Engineering, Civil &amp; Subcontracting
            Works, and Pavement &amp; External Works. Click any division circle below to launch its
            dedicated engineering portfolio and inspect individual services.
          </p>
        </div>
      </section>

      {/* Interactive Circular Division Selector */}
      <section className="py-14 sm:py-20 bg-[#F5F2EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ServiceDivisionSelector
            scopeId="services-divisions"
            activeDivision={activeDivision}
            onSelectDivision={handleSelectDivision}
            onEnquire={(divisionId, serviceName) => onOpenQuote({ divisionId, serviceName })}
          />

          <div className="mt-14 p-6 bg-[#FFFFFF] border border-[#DAD5CF] rounded-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h2 className="font-serif text-xl font-semibold text-[#20252B]">
                Need Combined Multi-Division Contracting?
              </h2>
              <p className="mt-1 text-sm text-[#58616B]">
                Planning a project combining pool construction, waterproofing, civil works, or
                external paving? Request a tailored engineering quotation or use our indicative pool
                calculator.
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
