import React from 'react';
import { ArrowRight, Building2, Check, Compass, ShieldCheck } from 'lucide-react';
import { DivisionId, SERVICE_DIVISIONS } from '../data/services';
import { PageRoute } from '../data/navigation';
import { SafeImage } from '../components/SafeImage';
import { SectionHeading } from '../components/SectionHeading';
import { WhyChooseUs } from '../components/WhyChooseUs';

interface AboutPageProps {
  onNavigate: (route: PageRoute, divisionId?: DivisionId) => void;
  onOpenQuote: () => void;
}

const CORE_VALUES = [
  {
    name: 'Quality',
    description: 'Clean workmanship, sound material detailing, and thorough finish checks across every trade.',
  },
  {
    name: 'Integrity',
    description: 'Transparent scope definitions, honest technical guidance, and clear project communication.',
  },
  {
    name: 'Reliability',
    description: 'Dependable scheduling and consistent site supervision from mobilisation through handover.',
  },
  {
    name: 'Precision',
    description: 'Accurate setting out, hydraulic sizing, waterproofing continuity, and surface alignment.',
  },
  {
    name: 'Commitment',
    description: 'Dedicated follow-through on both new construction packages and ongoing maintenance contracts.',
  },
  {
    name: 'Client Satisfaction',
    description: 'Tailoring practical engineering execution around the client’s operational and aesthetic goals.',
  },
];

const APPROACH_STAGES = [
  {
    step: '01',
    title: 'Understand',
    description: 'Listen carefully to site constraints, project requirements, and operational expectations.',
  },
  {
    step: '02',
    title: 'Plan',
    description: 'Coordinate methods, material specifications, trade interfaces, and realistic milestones.',
  },
  {
    step: '03',
    title: 'Execute',
    description: 'Deliver works cleanly on site under supervised quality and safety practices.',
  },
  {
    step: '04',
    title: 'Deliver',
    description: 'Test, commission, resolve snags, and hand over dependable engineering assets.',
  },
];

const TARGET_INDUSTRIES = [
  {
    title: 'Residential Developments',
    detail: 'Integrated civil, swimming pool, and external paving support for multi-unit housing.',
  },
  {
    title: 'Luxury Villas',
    detail: 'Private courtyard pools, water features, waterproofing, and architectural driveway paving.',
  },
  {
    title: 'Hotels & Hospitality',
    detail: 'Resort pool construction, water-feature hydraulics, refurbishment, and structured AMC upkeep.',
  },
  {
    title: 'Commercial Properties',
    detail: 'Subcontracting masonry blockwork, wet-area waterproofing, MEP coordination, and hardscaping.',
  },
  {
    title: 'Community Developments',
    detail: 'Shared recreational basins, pedestrian interlock walkways, and kerbstone perimeter works.',
  },
  {
    title: 'Infrastructure & External Developments',
    detail: 'Associated site civil packages, kerbstones, drainage interfaces, and heavy-duty paving.',
  },
];

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate, onOpenQuote }) => {
  return (
    <div>
      {/* 1. Hero */}
      <section className="relative bg-[#20252B] text-white overflow-hidden">
        <div className="absolute inset-0">
          <SafeImage
            src="/src/assets/images/division_civil_works_1797582646641.jpg"
            alt="Civil engineering and structural masonry site in the UAE"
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
            About Emirates Engineering Services
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight max-w-3xl">
            Dependable Engineering Across Water, Structure &amp; Surface.
          </h1>
          <p className="mt-4 text-base sm:text-lg text-white/85 max-w-2xl leading-relaxed">
            Emirates Engineering Services delivers practical and dependable engineering solutions
            through specialised expertise, quality workmanship and a commitment to reliable
            execution.
          </p>
        </div>
      </section>

      {/* 2. Who We Are & 3. Our Story */}
      <section className="py-16 sm:py-20 bg-[#FFFFFF] border-b border-[#DAD5CF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          <div>
            <SectionHeading
              kicker="Who We Are"
              title="A Multi-Division Engineering & Contracting Partner"
            />
            <p className="mt-4 text-sm sm:text-base text-[#58616B] leading-relaxed">
              Emirates Engineering Services (EES) is organised around three complementary
              disciplines: Swimming Pool Engineering, Civil &amp; Subcontracting Works, and Pavement
              &amp; External Works. Rather than treating pool basins, structural waterproofing,
              masonry, and surrounding hardscapes as disconnected trades, EES approaches external
              and civil packages as one coordinated engineering environment.
            </p>
          </div>

          <div>
            <SectionHeading
              kicker="Our Story"
              title="Purpose-Built Around Practical Execution"
            />
            <p className="mt-4 text-sm sm:text-base text-[#58616B] leading-relaxed">
              Property owners, hospitality operators, and main contractors frequently face delays
              when civil preparation, MEP interfaces, waterproofing, pool construction, and final
              paving sit across fragmented subcontractors. EES was structured to bring disciplined
              technical execution, clear communication, and accountable site supervision under one
              focused engineering banner.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Mission & 5. Vision */}
      <section className="py-16 sm:py-20 bg-[#F5F2EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          <div className="bg-[#FFFFFF] border border-[#DAD5CF] p-7 sm:p-9 rounded-sm">
            <div className="w-11 h-11 rounded-sm bg-[#F5F2EE] border border-[#DAD5CF] flex items-center justify-center text-[#701B38] mb-5">
              <Compass className="w-5 h-5" aria-hidden="true" />
            </div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#701B38]">
              Our Mission
            </p>
            <h2 className="mt-2 font-serif text-2xl font-semibold text-[#20252B]">
              Delivering Dependable Solutions
            </h2>
            <p className="mt-3 text-base text-[#58616B] leading-relaxed">
              To provide dependable engineering and contracting solutions through quality
              workmanship, technical precision and responsible project execution.
            </p>
          </div>

          <div className="bg-[#701B38] text-white p-7 sm:p-9 rounded-sm">
            <div className="w-11 h-11 rounded-sm bg-white/10 border border-[#B18A45]/40 flex items-center justify-center text-[#D7B472] mb-5">
              <ShieldCheck className="w-5 h-5" aria-hidden="true" />
            </div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D7B472]">
              Our Vision
            </p>
            <h2 className="mt-2 font-serif text-2xl font-semibold text-white">
              Lasting Engineering Value
            </h2>
            <p className="mt-3 text-base text-white/85 leading-relaxed">
              To be a trusted engineering services partner recognised for reliability, technical
              excellence and lasting value.
            </p>
          </div>
        </div>
      </section>

      {/* 6. Our Expertise */}
      <section className="py-16 sm:py-20 bg-[#FFFFFF] border-y border-[#DAD5CF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker="Three Core Disciplines"
            title="Our Expertise"
            description="Each EES division brings focused trade knowledge while coordinating seamlessly at site boundaries."
          />

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {SERVICE_DIVISIONS.map((div) => (
              <div
                key={div.id}
                className="bg-[#F5F2EE] border border-[#DAD5CF] p-6 rounded-sm flex flex-col justify-between"
              >
                <div>
                  <p className={`text-xs font-semibold uppercase tracking-wider ${div.accentText}`}>
                    Division {div.number} · {div.themeName}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-semibold text-[#20252B]">
                    {div.name}
                  </h3>
                  <p className="mt-3 text-sm text-[#58616B] leading-relaxed">{div.summary}</p>
                  <ul className="mt-4 space-y-1.5 text-xs text-[#20252B]">
                    {div.services.slice(0, 4).map((svc) => (
                      <li key={svc.id} className="flex items-start gap-2">
                        <Check
                          className="w-3.5 h-3.5 text-[#B18A45] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{svc.name}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate('services', div.id)}
                  className="mt-6 min-h-[44px] inline-flex items-center gap-2 text-sm font-semibold text-[#701B38] hover:text-[#56132A] transition-colors"
                >
                  <span>Explore {div.shortLabel}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Why Choose EES */}
      <section className="py-16 sm:py-20 bg-[#F5F2EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <SectionHeading
              kicker="Operational Discipline"
              title="Why Choose EES"
              description="Our project execution standards focus on clarity, technical accuracy, and reliable delivery."
            />
          </div>
          <WhyChooseUs />
        </div>
      </section>

      {/* 8. Core Values */}
      <section className="py-16 sm:py-20 bg-[#FFFFFF] border-y border-[#DAD5CF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker="Guiding Principles"
            title="Our Core Values"
            description="Six principles shaping our site conduct, engineering coordination, and client relationships."
          />

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {CORE_VALUES.map((val, index) => (
              <div key={val.name} className="p-6 border border-[#DAD5CF] bg-[#F5F2EE]/50 rounded-sm">
                <p className="text-xs font-semibold text-[#B18A45] tabular-nums">0{index + 1}</p>
                <h3 className="mt-2 font-serif text-xl font-semibold text-[#20252B]">{val.name}</h3>
                <p className="mt-2 text-sm text-[#58616B] leading-relaxed">{val.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Our Working Approach */}
      <section className="py-16 sm:py-20 bg-[#F5F2EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker="Methodology"
            title="Our Working Approach"
            description="Understand → Plan → Execute → Deliver."
          />

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {APPROACH_STAGES.map((stage) => (
              <div
                key={stage.title}
                className="bg-[#FFFFFF] border border-[#DAD5CF] p-6 rounded-sm"
              >
                <span className="font-serif text-3xl font-semibold text-[#701B38] tabular-nums">
                  {stage.step}
                </span>
                <h3 className="mt-3 font-serif text-xl font-semibold text-[#20252B]">
                  {stage.title}
                </h3>
                <p className="mt-2 text-sm text-[#58616B] leading-relaxed">{stage.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Industries We Serve */}
      <section className="py-16 sm:py-20 bg-[#FFFFFF] border-y border-[#DAD5CF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker="Target Sectors"
            title="Industries We Serve"
            description="Supporting residential, hospitality, commercial, and infrastructure developments across the UAE."
          />

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {TARGET_INDUSTRIES.map((sector) => (
              <div
                key={sector.title}
                className="p-6 border border-[#DAD5CF] bg-[#FFFFFF] rounded-sm flex items-start gap-4"
              >
                <Building2 className="w-5 h-5 text-[#701B38] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <h3 className="font-serif text-lg font-semibold text-[#20252B]">
                    {sector.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#58616B] leading-relaxed">{sector.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. CTA */}
      <section className="py-16 sm:py-20 bg-[#20252B] text-white text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold">
            Ready to Discuss Your Project Scope?
          </h2>
          <p className="mt-3 text-base text-white/80">
            Speak with EES regarding swimming pool engineering, civil subcontracting, or pavement
            works in the UAE.
          </p>
          <div className="mt-7 flex flex-col sm:flex-row justify-center gap-3.5">
            <button
              type="button"
              onClick={onOpenQuote}
              className="min-h-[48px] px-7 py-3 bg-[#701B38] text-white text-sm font-semibold rounded-sm hover:bg-[#56132A] transition-colors"
            >
              Request a Quote
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="min-h-[48px] px-7 py-3 bg-white text-[#20252B] text-sm font-semibold rounded-sm hover:bg-[#F5F2EE] transition-colors"
            >
              Contact Us
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
