import React from 'react';
import { Mail, Phone, MapPin, Clock, Linkedin, Instagram, Globe } from 'lucide-react';
import { NAV_ITEMS, PageRoute, PLACEHOLDER_CONTACT } from '../data/navigation';
import { SERVICE_DIVISIONS, DivisionId } from '../data/services';
import { EESLogo } from './EESLogo';

interface FooterProps {
  onNavigate: (route: PageRoute, divisionId?: DivisionId) => void;
  onOpenQuote: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenQuote }) => {
  return (
    <footer className="bg-[#701B38] text-white border-t border-[#B18A45]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-16 pb-20 sm:pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Column 1: Brand intro */}
          <div>
            <EESLogo variant="light" compact />
            <p className="mt-4 text-sm text-white/80 leading-relaxed">
              Emirates Engineering Services (EES) delivers dependable engineering and contracting
              solutions across swimming pool construction, civil &amp; subcontracting works, and
              pavement &amp; external development.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <button
                type="button"
                onClick={onOpenQuote}
                className="min-h-[40px] px-4 py-2 bg-[#B18A45] text-[#20252B] text-xs font-semibold tracking-wide rounded-sm hover:bg-[#c59d56] transition-colors whitespace-nowrap"
              >
                Request a Quote
              </button>
            </div>
          </div>

          {/* Column 2: Quick Navigation */}
          <div>
            <h3 className="font-serif text-base font-semibold text-white tracking-wide">
              Quick Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.path}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.id);
                    }}
                    className="text-white/80 hover:text-white transition-colors inline-block py-0.5"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Service Divisions */}
          <div>
            <h3 className="font-serif text-base font-semibold text-white tracking-wide">
              Engineering Divisions
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              {SERVICE_DIVISIONS.map((division) => (
                <li key={division.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate('services', division.id)}
                    className="text-left text-white/80 hover:text-white transition-colors"
                  >
                    <span className="text-[#D7B472] font-semibold mr-2">{division.number}</span>
                    <span>{division.name}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & Social Placeholders */}
          <div>
            <h3 className="font-serif text-base font-semibold text-white tracking-wide">
              Contact Information
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white/80">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#D7B472] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{PLACEHOLDER_CONTACT.phone}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#D7B472] shrink-0 mt-0.5" aria-hidden="true" />
                <span className="break-all">{PLACEHOLDER_CONTACT.email}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D7B472] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{PLACEHOLDER_CONTACT.coverage}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#D7B472] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{PLACEHOLDER_CONTACT.hours}</span>
              </li>
            </ul>

            <div className="mt-5 flex items-center gap-3">
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('contact');
                }}
                aria-label="LinkedIn placeholder"
                className="w-10 h-10 inline-flex items-center justify-center border border-white/25 rounded-sm text-white/80 hover:text-white hover:border-[#D7B472] transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('contact');
                }}
                aria-label="Instagram placeholder"
                className="w-10 h-10 inline-flex items-center justify-center border border-white/25 rounded-sm text-white/80 hover:text-white hover:border-[#D7B472] transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('contact');
                }}
                aria-label="Corporate portal placeholder"
                className="w-10 h-10 inline-flex items-center justify-center border border-white/25 rounded-sm text-white/80 hover:text-white hover:border-[#D7B472] transition-colors"
              >
                <Globe className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/70">
          <p>© {new Date().getFullYear()} Emirates Engineering Services (EES). All rights reserved.</p>
          <p>
            Illustrative portfolio &amp; pricing models shown for demonstration; subject to site
            survey confirmation.
          </p>
        </div>
      </div>
    </footer>
  );
};
