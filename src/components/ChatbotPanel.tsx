import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Bot, Send, X } from 'lucide-react';
import { DivisionId } from '../data/services';
import { PageRoute } from '../data/navigation';
import {
  ChatbotAction,
  generateChatbotReply,
  getChatbotGreeting,
} from '../utils/chatbot';
import { QuotePrefill } from './QuotePanel';

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  suggestions?: string[];
  action?: ChatbotAction;
}

interface ChatbotPanelProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenQuote: (prefill?: QuotePrefill) => void;
  onNavigate: (route: PageRoute, divisionId?: DivisionId) => void;
}

export const ChatbotPanel: React.FC<ChatbotPanelProps> = ({
  isOpen,
  onClose,
  onOpenQuote,
  onNavigate,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    const welcome = getChatbotGreeting();
    return [
      {
        id: 'welcome-0',
        sender: 'bot',
        text: welcome.text,
        suggestions: welcome.suggestions,
      },
    ];
  });
  const [input, setInput] = useState('');
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown, { capture: true });
    return () => window.removeEventListener('keydown', handleKeyDown, { capture: true });
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) return;
    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 120);
    return () => window.clearTimeout(timer);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  const sendMessage = (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      sender: 'user',
      text: trimmed,
    };
    const botResponse = generateChatbotReply(trimmed);
    const botMsg: ChatMessage = {
      id: `bot-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      sender: 'bot',
      text: botResponse.text,
      suggestions: botResponse.suggestions,
      action: botResponse.action,
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleAction = (action: ChatbotAction) => {
    onClose();
    if (action.type === 'quote') {
      onOpenQuote({
        divisionId: action.divisionId,
        serviceName: action.serviceName,
      });
    } else {
      onNavigate(action.route, action.divisionId);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.section
          key="ees-chatbot-panel"
          initial={{ opacity: 0, y: 16, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 14, scale: 0.97 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          role="dialog"
          aria-modal="false"
          aria-label="EES Engineering Assistant Chatbot"
          className="fixed right-3 sm:right-6 bottom-[calc(max(1rem,env(safe-area-inset-bottom))+7.25rem)] z-[48] w-[calc(100vw-1.5rem)] sm:w-[390px] max-h-[min(520px,calc(100dvh-9rem))] flex flex-col bg-[#FFFFFF] border border-[#DAD5CF] rounded-sm shadow-[0_20px_50px_rgba(32,37,43,0.22)] overflow-hidden"
        >
          {/* Header */}
          <div className="shrink-0 bg-[#701B38] text-white px-4 py-3 border-b-2 border-[#B18A45] flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="w-8 h-8 rounded-sm bg-[#56132A] border border-[#B18A45]/70 flex items-center justify-center shrink-0">
                <Bot className="w-4 h-4 text-[#D7B472]" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <h2 className="font-serif text-base font-semibold leading-tight truncate">
                  EES Engineering Assistant
                </h2>
                <p className="text-[11px] text-white/80 truncate">
                  Pools · Civil · Pavement &amp; AMC Guide
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close EES Assistant"
              className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-sm text-white/90 hover:text-white hover:bg-[#56132A] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D7B472]"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {/* Conversation History */}
          <div className="flex-1 overflow-y-auto overscroll-contain p-3.5 sm:p-4 space-y-3.5 bg-[#F5F2EE]">
            {messages.map((msg, idx) => {
              const isLatestBot =
                msg.sender === 'bot' && idx === messages.length - 1;

              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.sender === 'user' ? 'items-end' : 'items-start'
                  }`}
                >
                  <div
                    className={`max-w-[88%] px-3.5 py-2.5 rounded-sm text-xs sm:text-[13px] leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-[#701B38] text-white'
                        : 'bg-[#FFFFFF] border border-[#DAD5CF] text-[#20252B] shadow-[0_1px_4px_rgba(32,37,43,0.04)]'
                    }`}
                  >
                    <p>{msg.text}</p>

                    {msg.action && (
                      <button
                        type="button"
                        onClick={() => handleAction(msg.action!)}
                        className="mt-2.5 min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#701B38] hover:bg-[#56132A] text-white text-xs font-semibold rounded-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#701B38]"
                      >
                        <span>{msg.action.label}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#D7B472]" aria-hidden="true" />
                      </button>
                    )}
                  </div>

                  {isLatestBot && msg.suggestions && msg.suggestions.length > 0 && (
                    <div
                      className="mt-2 flex flex-wrap gap-1.5 max-w-full"
                      aria-label="Quick topic suggestions"
                    >
                      {msg.suggestions.map((suggestion) => (
                        <button
                          key={suggestion}
                          type="button"
                          onClick={() => sendMessage(suggestion)}
                          className="min-h-[36px] px-2.5 py-1 bg-[#FFFFFF] hover:bg-[#FAF6EF] border border-[#DAD5CF] hover:border-[#B18A45] text-[11px] font-semibold text-[#701B38] rounded-sm transition-colors text-left"
                        >
                          {suggestion}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
            <div ref={endRef} />
          </div>

          {/* Input Composer */}
          <form
            onSubmit={handleSubmit}
            className="shrink-0 bg-[#FFFFFF] border-t border-[#DAD5CF] p-2.5 sm:p-3"
          >
            <div className="flex items-center gap-2">
              <label htmlFor="ees-chatbot-input" className="sr-only">
                Ask EES Assistant a question
              </label>
              <input
                ref={inputRef}
                id="ees-chatbot-input"
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about pools, AMC, civil, or quotes..."
                className="flex-1 min-w-0 min-h-[44px] px-3 py-2 bg-[#F5F2EE] border border-[#DAD5CF] rounded-sm text-xs sm:text-sm text-[#20252B] placeholder:text-[#58616B] focus:outline-none focus:border-[#701B38]"
              />
              <button
                type="submit"
                disabled={!input.trim()}
                aria-label="Send message"
                className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center bg-[#701B38] hover:bg-[#56132A] disabled:bg-[#DAD5CF] disabled:text-[#58616B] text-white rounded-sm transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#701B38]"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            <p className="mt-1.5 text-[10px] text-[#58616B]">
              Automated scope guide · Pricing &amp; WhatsApp contact are illustrative demos.
            </p>
          </form>
        </motion.section>
      )}
    </AnimatePresence>
  );
};
