import React from 'react';

interface AMCBillingToggleProps {
  billingCycle: 'monthly' | 'annual';
  onChange: (cycle: 'monthly' | 'annual') => void;
}

export const AMCBillingToggle: React.FC<AMCBillingToggleProps> = ({
  billingCycle,
  onChange,
}) => {
  return (
    <div className="inline-flex flex-col items-center gap-2">
      <div
        role="group"
        aria-label="AMC billing frequency"
        className="inline-flex items-center p-1 bg-[#FFFFFF] border border-[#DAD5CF] rounded-sm"
      >
        <button
          type="button"
          onClick={() => onChange('monthly')}
          aria-pressed={billingCycle === 'monthly'}
          className={`min-h-[44px] px-4 sm:px-5 py-2 text-xs sm:text-sm font-semibold rounded-sm transition-colors whitespace-nowrap ${
            billingCycle === 'monthly'
              ? 'bg-[#701B38] text-white'
              : 'text-[#20252B] hover:text-[#701B38]'
          }`}
        >
          Monthly
        </button>
        <button
          type="button"
          onClick={() => onChange('annual')}
          aria-pressed={billingCycle === 'annual'}
          className={`min-h-[44px] px-4 sm:px-5 py-2 text-xs sm:text-sm font-semibold rounded-sm transition-colors whitespace-nowrap ${
            billingCycle === 'annual'
              ? 'bg-[#701B38] text-white'
              : 'text-[#20252B] hover:text-[#701B38]'
          }`}
        >
          Annual (10% Demo Discount)
        </button>
      </div>
      <p className="text-xs text-[#58616B] text-center">
        Illustrative demo pricing · 10% annual discount subject to EES contract confirmation
      </p>
    </div>
  );
};
