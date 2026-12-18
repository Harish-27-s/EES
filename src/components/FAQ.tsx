import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

export interface FAQItem {
  question: string;
  answer: string;
}

interface FAQProps {
  items: FAQItem[];
}

export const FAQ: React.FC<FAQProps> = ({ items }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[#DAD5CF] border-y border-[#DAD5CF] bg-[#FFFFFF]">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.question}>
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full min-h-[56px] px-5 sm:px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-[#F5F2EE]/60 transition-colors"
            >
              <span className="font-serif text-base sm:text-lg font-semibold text-[#20252B]">
                {item.question}
              </span>
              {isOpen ? (
                <ChevronUp className="w-5 h-5 text-[#701B38] shrink-0" aria-hidden="true" />
              ) : (
                <ChevronDown className="w-5 h-5 text-[#58616B] shrink-0" aria-hidden="true" />
              )}
            </button>
            {isOpen && (
              <div className="px-5 sm:px-6 pb-5 text-sm sm:text-base text-[#58616B] leading-relaxed animate-panel-enter">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
