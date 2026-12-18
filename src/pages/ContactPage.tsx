import React from 'react';
import { Clock, Mail, MapPin, Phone, Info } from 'lucide-react';
import { PLACEHOLDER_CONTACT, UAE_EMIRATES } from '../data/navigation';
import { SafeImage } from '../components/SafeImage';
import { SectionHeading } from '../components/SectionHeading';
import { ContactForm } from '../components/ContactForm';

interface ContactPageProps {
  onOpenQuote: () => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onOpenQuote }) => {
  return (
    <div>
      {/* 1. Contact Hero */}
      <section className="relative bg-[#20252B] text-white overflow-hidden">
        <div className="absolute inset-0">
          <SafeImage
            src="/src/assets/images/division_pavement_works_1797582646912.jpg"
            alt="UAE residential development hardscaping and external engineering works"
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
            Emirates Engineering Services · UAE
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight max-w-3xl">
            Contact Us
          </h1>
          <p className="mt-4 text-base sm:text-lg text-white/85 max-w-2xl leading-relaxed">
            Reach out to discuss swimming pool engineering, annual maintenance contracts, civil
            subcontracting, or pavement and external development across the Emirates.
          </p>
        </div>
      </section>

      {/* 2. Intro + 3. Contact Details + 4. Service Coverage + 5. Form + 6. Business Hours */}
      <section className="py-14 sm:py-20 bg-[#F5F2EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left column: Intro, Placeholder Contact Details, Coverage, Hours */}
          <div className="lg:col-span-5 space-y-6">
            <SectionHeading
              kicker="Get in Touch"
              title="Speak With Our Engineering Team"
              description="Whether you are a private villa owner, hospitality operator, or main contractor, share your project scope for a structured technical consultation."
            />

            <div className="bg-[#FFFFFF] border border-[#DAD5CF] p-6 rounded-sm space-y-5">
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#701B38] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#58616B]">
                    Telephone
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-[#20252B]">
                    {PLACEHOLDER_CONTACT.phone}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#701B38] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#58616B]">
                    Email
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-[#20252B] break-all">
                    {PLACEHOLDER_CONTACT.email}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#701B38] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#58616B]">
                    Business Hours
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-[#20252B]">
                    {PLACEHOLDER_CONTACT.hours}
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-[#DAD5CF] flex items-start gap-2.5 text-xs text-[#58616B]">
                <Info className="w-4 h-4 text-[#B18A45] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{PLACEHOLDER_CONTACT.note}</span>
              </div>
            </div>

            {/* Service Coverage */}
            <div className="bg-[#FFFFFF] border border-[#DAD5CF] p-6 rounded-sm">
              <div className="flex items-center gap-2 mb-3">
                <MapPin className="w-5 h-5 text-[#701B38]" aria-hidden="true" />
                <h2 className="font-serif text-xl font-semibold text-[#20252B]">
                  UAE Service Coverage
                </h2>
              </div>
              <p className="text-sm text-[#58616B] leading-relaxed">
                Emirates Engineering Services serves residential, commercial, and hospitality
                projects across all seven Emirates:
              </p>
              <p className="mt-3 text-sm font-medium text-[#20252B] leading-relaxed">
                {UAE_EMIRATES.join(' · ')}
              </p>
            </div>
          </div>

          {/* Right column: Validated Enquiry Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>

      {/* 7. Final CTA */}
      <section className="py-14 sm:py-20 bg-[#20252B] text-white text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold">
            Prefer a Quick Scope Brief?
          </h2>
          <p className="mt-3 text-base text-white/80">
            Open the floating quotation drawer from any page to capture your division, Emirate,
            and project notes in moments.
          </p>
          <button
            type="button"
            onClick={onOpenQuote}
            className="mt-7 min-h-[48px] px-7 py-3 bg-[#701B38] text-white text-sm font-semibold rounded-sm hover:bg-[#56132A] transition-colors"
          >
            Open Quotation Drawer
          </button>
        </div>
      </section>
    </div>
  );
};
