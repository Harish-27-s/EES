import React, { useState } from 'react';
import { Info } from 'lucide-react';
import { AMC_COMPARISON_ROWS, AMC_FAQS, AMC_PACKAGES } from '../data/amcPackages';
import { DivisionId } from '../data/services';
import { SafeImage } from '../components/SafeImage';
import { SectionHeading } from '../components/SectionHeading';
import { AMCBillingToggle } from '../components/AMCBillingToggle';
import { AMCPricingCard } from '../components/AMCPricingCard';
import { FAQ } from '../components/FAQ';

interface AMCPageProps {
  onOpenQuote: (prefill?: { divisionId?: DivisionId; serviceName?: string }) => void;
}

export const AMCPage: React.FC<AMCPageProps> = ({ onOpenQuote }) => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('monthly');

  return (
    <div>
      {/* Hero */}
      <section className="relative bg-[#20252B] text-white overflow-hidden">
        <div className="absolute inset-0">
          <SafeImage
            src="/src/assets/images/pool_mep_equipment_1797582648820.jpg"
            alt="Clean swimming pool plant room with circulation pumps and sand filtration"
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
            Swimming Pool Engineering · Annual Maintenance Contracts
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight max-w-3xl">
            Annual Maintenance Contracts (AMC)
          </h1>
          <p className="mt-4 text-base sm:text-lg text-white/85 max-w-2xl leading-relaxed">
            Scheduled swimming pool cleaning, water-chemistry management, and preventive plant-room
            inspections tailored for UAE residential villas and commercial properties.
          </p>
        </div>
      </section>

      {/* Illustrative Disclaimer + Toggle + Pricing Cards */}
      <section className="py-14 sm:py-20 bg-[#F5F2EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10 p-4 sm:p-5 bg-[#FFFFFF] border border-[#B18A45]/60 rounded-sm flex items-start gap-3">
            <Info className="w-5 h-5 text-[#701B38] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-xs sm:text-sm text-[#20252B] leading-relaxed">
              <strong>Illustrative Demo Pricing Notice:</strong> All package rates (AED 499, AED
              799, AED 1,299), visit commitments, response targets, and the 10% annual billing
              discount are illustrative demonstration information requiring EES site verification
              and formal confirmation.
            </p>
          </div>

          <div className="flex justify-center mb-10 sm:mb-12">
            <AMCBillingToggle billingCycle={billingCycle} onChange={setBillingCycle} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {AMC_PACKAGES.map((pkg) => (
              <AMCPricingCard
                key={pkg.id}
                pkg={pkg}
                billingCycle={billingCycle}
                onEnquire={(pkgName) =>
                  onOpenQuote({
                    divisionId: 'pool',
                    serviceName: `Annual Maintenance Contracts — ${pkgName}`,
                  })
                }
              />
            ))}
          </div>
        </div>
      </section>

      {/* Package Service Comparison (Stacked cards on mobile, clean table on md+) */}
      <section className="py-14 sm:py-20 bg-[#FFFFFF] border-y border-[#DAD5CF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker="Side-by-Side Overview"
            title="Included Service Comparison"
            description="Compare visit frequency, water care, and equipment checks across our illustrative AMC tiers."
          />

          {/* Mobile stacked comparison cards (zero horizontal scroll) */}
          <div className="mt-8 space-y-4 md:hidden">
            {AMC_COMPARISON_ROWS.map((row) => (
              <div key={row.feature} className="border border-[#DAD5CF] bg-[#F5F2EE]/50 p-4 rounded-sm">
                <h3 className="font-serif text-base font-semibold text-[#20252B] mb-3">
                  {row.feature}
                </h3>
                <dl className="grid grid-cols-2 gap-2.5 text-xs">
                  <div>
                    <dt className="text-[#58616B]">Basic</dt>
                    <dd className="font-medium text-[#20252B] mt-0.5">{row.basic}</dd>
                  </div>
                  <div>
                    <dt className="text-[#701B38] font-semibold">Standard</dt>
                    <dd className="font-medium text-[#20252B] mt-0.5">{row.standard}</dd>
                  </div>
                  <div>
                    <dt className="text-[#58616B]">Premium VIP</dt>
                    <dd className="font-medium text-[#20252B] mt-0.5">{row.premium}</dd>
                  </div>
                  <div>
                    <dt className="text-[#58616B]">Commercial</dt>
                    <dd className="font-medium text-[#20252B] mt-0.5">{row.commercial}</dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>

          {/* Desktop comparison table */}
          <div className="hidden md:block mt-10 border border-[#DAD5CF] rounded-sm overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#F5F2EE] border-b border-[#DAD5CF] text-xs font-semibold uppercase tracking-wider text-[#20252B]">
                  <th className="py-4 px-5">Service Aspect</th>
                  <th className="py-4 px-5">Basic</th>
                  <th className="py-4 px-5 text-[#701B38]">Standard (Recommended)</th>
                  <th className="py-4 px-5">Premium VIP</th>
                  <th className="py-4 px-5">Commercial &amp; Resort</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DAD5CF] text-sm">
                {AMC_COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature} className="hover:bg-[#F5F2EE]/40">
                    <td className="py-4 px-5 font-medium text-[#20252B]">{row.feature}</td>
                    <td className="py-4 px-5 text-[#58616B]">{row.basic}</td>
                    <td className="py-4 px-5 text-[#20252B] font-medium">{row.standard}</td>
                    <td className="py-4 px-5 text-[#58616B]">{row.premium}</td>
                    <td className="py-4 px-5 text-[#58616B]">{row.commercial}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-14 sm:py-20 bg-[#F5F2EE]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <SectionHeading
              kicker="Common Questions"
              title="AMC Frequently Asked Questions"
              description="Clarifications on demo package pricing, chemical scope, and contract confirmation."
            />
          </div>
          <FAQ items={AMC_FAQS} />

          <div className="mt-10 p-6 sm:p-8 bg-[#701B38] text-white rounded-sm flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div>
              <h3 className="font-serif text-2xl font-semibold">
                Managing Multiple Pools or a Resort Facility?
              </h3>
              <p className="mt-1.5 text-sm text-white/85">
                Request a tailored AMC schedule matched to your basin volume, plant equipment, and
                site access hours.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                onOpenQuote({
                  divisionId: 'pool',
                  serviceName: 'Annual Maintenance Contracts — Custom Commercial Quote',
                })
              }
              className="min-h-[48px] px-6 py-3 bg-[#B18A45] text-[#20252B] text-sm font-semibold rounded-sm hover:bg-[#c59d56] transition-colors whitespace-nowrap shrink-0"
            >
              Request a Custom Quote
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
