import React from 'react';
import { Info, Calculator } from 'lucide-react';
import { DivisionId } from '../data/services';
import { PLANNED_CALCULATORS } from '../data/calculatorOptions';
import { SafeImage } from '../components/SafeImage';
import { SectionHeading } from '../components/SectionHeading';
import { PoolCostCalculator } from '../components/PoolCostCalculator';

interface CalculatorsPageProps {
  onOpenQuote: (prefill?: {
    divisionId?: DivisionId;
    serviceName?: string;
    location?: string;
    notes?: string;
  }) => void;
}

export const CalculatorsPage: React.FC<CalculatorsPageProps> = ({ onOpenQuote }) => {
  return (
    <div>
      {/* Hero */}
      <section className="relative bg-[#20252B] text-white overflow-hidden">
        <div className="absolute inset-0">
          <SafeImage
            src="/src/assets/images/hero_infinity_pool_1797582645106.jpg"
            alt="Architectural swimming pool budgeting and planning reference"
            loading="eager"
            className="w-full h-full object-cover opacity-30"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#20252B]/95 via-[#701B38]/65 to-[#20252B]/80"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#D7B472] mb-3">
            Engineering Planning Tools
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight max-w-3xl">
            Swimming Pool Cost Calculator
          </h1>
          <p className="mt-4 text-base sm:text-lg text-white/85 max-w-2xl leading-relaxed">
            Explore an indicative budgeting range based on pool style, dimensions, UAE project
            location, and optional feature selections.
          </p>
        </div>
      </section>

      {/* Calculator Body */}
      <section className="py-12 sm:py-16 bg-[#F5F2EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 p-4 sm:p-5 bg-[#FFFFFF] border border-[#B18A45]/60 rounded-sm flex items-start gap-3">
            <Info className="w-5 h-5 text-[#701B38] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-xs sm:text-sm text-[#20252B] leading-relaxed">
              <strong>Important Pricing Disclaimer:</strong> Output ranges below use an
              illustrative budgeting model rather than a validated construction price matrix. Add-on
              figures (Heater/Chiller AED 12,000, RGB LED Lights AED 3,500, Stainless Water Blade
              AED 6,500, Salt Chlorinator AED 7,500, Travertine Decking AED 15,000) are demo
              reference values subject to confirmation. The result is not a binding quotation.
            </p>
          </div>

          <PoolCostCalculator onRequestDetailedQuote={(prefill) => onOpenQuote(prefill)} />
        </div>
      </section>

      {/* Planned Future Calculators */}
      <section className="py-14 sm:py-20 bg-[#FFFFFF] border-t border-[#DAD5CF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker="Upcoming Engineering Utilities"
            title="Planned Calculators"
            description="Additional technical estimators slated for future phases—shown here as planned previews only."
          />

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {PLANNED_CALCULATORS.map((calc) => (
              <div
                key={calc.title}
                className="bg-[#F5F2EE]/60 border border-[#DAD5CF] p-6 rounded-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <Calculator className="w-5 h-5 text-[#701B38]" aria-hidden="true" />
                    <span className="text-xs font-semibold text-[#58616B]">{calc.status}</span>
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-[#20252B]">{calc.title}</h3>
                  <p className="mt-2 text-sm text-[#58616B] leading-relaxed">{calc.description}</p>
                </div>
                <p className="mt-5 pt-3 border-t border-[#DAD5CF] text-xs text-[#58616B]">
                  Preview only · Not currently active
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
