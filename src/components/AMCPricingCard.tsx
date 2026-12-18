import React, { useState } from 'react';
import { Check, ChevronDown, ChevronUp, ArrowUpRight } from 'lucide-react';
import { AMCPackage } from '../data/amcPackages';
import { calculateAmcPrice, formatAED } from '../utils/calculator';

interface AMCPricingCardProps {
  pkg: AMCPackage;
  billingCycle: 'monthly' | 'annual';
  onEnquire: (pkgName: string) => void;
  compact?: boolean;
}

export const AMCPricingCard: React.FC<AMCPricingCardProps> = ({
  pkg,
  billingCycle,
  onEnquire,
  compact = false,
}) => {
  const [detailsOpen, setDetailsOpen] = useState(false);
  const price = calculateAmcPrice(pkg.monthlyPriceAED, billingCycle);

  return (
    <article
      className={`flex flex-col justify-between bg-[#FFFFFF] rounded-sm p-6 sm:p-7 transition-all duration-200 ${
        pkg.recommended
          ? 'border-2 border-[#701B38] shadow-md'
          : 'border border-[#DAD5CF] hover:border-[#B18A45]'
      }`}
    >
      <div>
        <div className="flex items-center justify-between gap-2 min-h-[20px]">
          <span className="text-xs font-medium text-[#58616B]">{pkg.visitsLabel}</span>
          {pkg.recommended && (
            <span className="text-xs font-semibold uppercase tracking-wider text-[#701B38]">
              Recommended
            </span>
          )}
        </div>

        <h3 className="mt-2 font-serif text-2xl font-semibold text-[#20252B]">{pkg.name}</h3>
        <p className="mt-1.5 text-sm text-[#58616B] leading-relaxed">{pkg.subtitle}</p>

        <div className="mt-5 pb-5 border-b border-[#DAD5CF]">
          {price.monthlyDisplayAED !== null ? (
            <div>
              <div className="flex items-baseline gap-2">
                <span className="font-serif text-3xl sm:text-4xl font-semibold text-[#20252B] tabular-nums">
                  {formatAED(price.monthlyDisplayAED)}
                </span>
                <span className="text-sm text-[#58616B]">/ month</span>
              </div>
              {billingCycle === 'annual' && price.annualTotalAED !== null && (
                <p className="mt-1.5 text-xs text-[#701B38] font-medium tabular-nums">
                  {formatAED(price.annualTotalAED)} / year (saves {formatAED(price.annualSavingsAED ?? 0)} illustrative)
                </p>
              )}
              {billingCycle === 'monthly' && (
                <p className="mt-1.5 text-xs text-[#58616B]">
                  Illustrative demo rate · Subject to site survey
                </p>
              )}
            </div>
          ) : (
            <div>
              <span className="font-serif text-3xl font-semibold text-[#20252B]">
                Custom Quotation
              </span>
              <p className="mt-1.5 text-xs text-[#58616B]">
                Scoped to commercial pool volume &amp; operating schedule
              </p>
            </div>
          )}
        </div>

        <ul className="mt-5 space-y-2.5 text-sm text-[#20252B]">
          {(compact ? pkg.highlights.slice(0, 5) : pkg.highlights).map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <Check className="w-4 h-4 text-[#B18A45] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        {!compact && (
          <div className="mt-5 pt-4 border-t border-[#DAD5CF]/70">
            <button
              type="button"
              onClick={() => setDetailsOpen((prev) => !prev)}
              aria-expanded={detailsOpen}
              className="min-h-[44px] inline-flex items-center gap-1.5 text-xs font-semibold text-[#20252B] hover:text-[#701B38] transition-colors"
            >
              <span>{detailsOpen ? 'Hide Package Scope Notes' : 'View Package Scope Notes'}</span>
              {detailsOpen ? (
                <ChevronUp className="w-4 h-4" aria-hidden="true" />
              ) : (
                <ChevronDown className="w-4 h-4" aria-hidden="true" />
              )}
            </button>

            {detailsOpen && (
              <ul className="mt-3 space-y-1.5 text-xs text-[#58616B] leading-relaxed animate-panel-enter">
                {pkg.detailedScope.map((detail) => (
                  <li key={detail}>· {detail}</li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>

      <div className="mt-6 pt-2">
        <button
          type="button"
          onClick={() => onEnquire(pkg.name)}
          className={`w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold rounded-sm transition-colors ${
            pkg.recommended
              ? 'bg-[#701B38] text-white hover:bg-[#56132A]'
              : 'bg-[#F5F2EE] text-[#20252B] border border-[#DAD5CF] hover:bg-[#701B38] hover:text-white hover:border-[#701B38]'
          }`}
        >
          <span>{pkg.ctaLabel}</span>
          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
};
