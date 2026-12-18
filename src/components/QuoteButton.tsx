import React from 'react';
import { MessageSquareText, X } from 'lucide-react';
import { WHATSAPP_DEMO_URL } from '../utils/chatbot';

interface QuoteButtonProps {
  onClick: () => void;
  isChatOpen?: boolean;
}

export const QuoteButton: React.FC<QuoteButtonProps> = ({
  onClick,
  isChatOpen = false,
}) => {
  return (
    <div className="fixed right-4 sm:right-6 bottom-[max(1rem,env(safe-area-inset-bottom))] z-30 flex flex-col items-end gap-2">
      <a
        href={WHATSAPP_DEMO_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp (+971 4 000 0000 Demo Placeholder)"
        title="WhatsApp (+971 4 000 0000 Demo Placeholder)"
        className="min-h-[44px] inline-flex items-center gap-1.5 px-3 py-2 bg-[#166534] hover:bg-[#14532D] text-white text-xs font-semibold tracking-wide rounded-sm border border-[#22C55E]/40 shadow-md hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#166534]"
      >
        <svg
          viewBox="0 0 24 24"
          className="w-4 h-4 shrink-0 fill-current text-[#86EFAC]"
          aria-hidden="true"
        >
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.79 14.07c-.24.68-1.42 1.3-1.95 1.38-.51.08-1.15.11-1.85-.11-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.9-4.29-5.05-4.49-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.59-.38.79-.38.2 0 .4 0 .57.01.18.01.43-.07.67.51.24.59.84 2.04.91 2.19.07.15.12.33.02.53-.1.2-.15.33-.3.51-.15.18-.32.4-.45.54-.15.15-.31.31-.13.62.18.3.79 1.3 1.69 2.11 1.16 1.04 2.14 1.36 2.44 1.51.3.15.48.13.66-.08.18-.2.76-.88.96-1.19.2-.3.41-.25.68-.15.27.1 1.74.82 2.04.97.3.15.5.22.57.34.08.12.08.7-.16 1.38z" />
        </svg>
        <span className="whitespace-nowrap">WhatsApp</span>
      </a>

      <button
        type="button"
        onClick={onClick}
        aria-expanded={isChatOpen}
        aria-label={isChatOpen ? 'Close EES Assistant Chatbot' : 'Get in Touch — Open EES Chatbot'}
        className="min-h-[48px] inline-flex items-center gap-2.5 px-4 sm:px-5 py-3 bg-[#701B38] text-white text-xs sm:text-sm font-semibold tracking-wide rounded-sm border border-[#B18A45]/70 shadow-lg hover:bg-[#56132A] hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#701B38]"
      >
        {isChatOpen ? (
          <X className="w-4 h-4 text-[#D7B472] shrink-0" aria-hidden="true" />
        ) : (
          <MessageSquareText className="w-4 h-4 text-[#D7B472] shrink-0" aria-hidden="true" />
        )}
        <span className="whitespace-nowrap">Get in Touch</span>
      </button>
    </div>
  );
};

