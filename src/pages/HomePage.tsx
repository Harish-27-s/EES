import React, { useEffect, useRef, useState } from 'react';
import { LayoutGroup, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import {
  DivisionId,
  EngineeringService,
  FEATURED_SERVICES,
  SERVICE_DIVISIONS,
} from '../data/services';
import { ProjectItem } from '../data/projects';
import { AMC_PACKAGES } from '../data/amcPackages';
import { PageRoute } from '../data/navigation';
import { HeroSection } from '../components/HeroSection';
import { SectionHeading } from '../components/SectionHeading';
import { ServiceDivisionSelector } from '../components/ServiceDivisionSelector';
import { DIVISION_FULLSCREEN_THEMES } from '../components/ServiceCard';
import { ServiceDetailModal } from '../components/ServiceDetailModal';
import { WhyChooseUs } from '../components/WhyChooseUs';
import { ServiceVisual } from '../components/ServiceVisual';
import { FeaturedProjects } from '../components/FeaturedProjects';
import { AMCPricingCard } from '../components/AMCPricingCard';
import { ProcessTimeline } from '../components/ProcessTimeline';

interface HomePageProps {
  onNavigate: (route: PageRoute, divisionId?: DivisionId) => void;
  onOpenQuote: (prefill?: { divisionId?: DivisionId; serviceName?: string }) => void;
  onSelectProject: (project: ProjectItem) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onOpenQuote,
  onSelectProject,
}) => {
  const introRef = useRef<HTMLElement>(null);
  const divisionsRef = useRef<HTMLElement>(null);
  const [activeDivision, setActiveDivision] = useState<DivisionId | null>(null);
  const [selectedFeaturedService, setSelectedFeaturedService] =
    useState<EngineeringService | null>(null);

  const selectedFeaturedDivision = selectedFeaturedService
    ? (SERVICE_DIVISIONS.find((d) => d.id === selectedFeaturedService.divisionId) ?? null)
    : null;

  useEffect(() => {
    if (!selectedFeaturedService) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedFeaturedService(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedFeaturedService]);

  const previewPackages = AMC_PACKAGES.slice(0, 3);

  return (
    <div>
      {/* Section 1: Hero */}
      <HeroSection
        onExploreServices={() =>
          divisionsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
        onRequestQuote={() => onOpenQuote()}
        onScrollToIntro={() =>
          introRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
      />

      {/* Section 2: Company Introduction */}
      <section
        ref={introRef}
        aria-labelledby="intro-heading"
        className="py-16 sm:py-20 lg:py-24 bg-[#FFFFFF] border-b border-[#DAD5CF]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-7">
            <SectionHeading
              kicker="Multi-Division Engineering Partner"
              title="Engineering Solutions. Complete Confidence."
              description="Emirates Engineering Services (EES) delivers dependable engineering and contracting packages across three dedicated divisions—Swimming Pool Engineering, Civil & Subcontracting Works, and Pavement & External Works."
            />
            <p className="mt-4 text-sm sm:text-base text-[#58616B] leading-relaxed max-w-2xl">
              From structural waterproofing and private residential pools to community interlocking
              paving and annual plant-room care, our team coordinates every interface with clear
              communication and practical technical oversight.
            </p>
          </div>

          <div className="lg:col-span-5 bg-[#F5F2EE] border border-[#DAD5CF] p-6 sm:p-8 rounded-sm">
            <h3 className="font-serif text-xl font-semibold text-[#20252B]">
              Core Operational Focus
            </h3>
            <ul className="mt-4 space-y-3 text-sm sm:text-base text-[#20252B]">
              {[
                'Quality workmanship across structural and finishing trades',
                'Technical precision in hydraulics, civil detailing, and levels',
                'Practical execution coordinated around real site schedules',
                'Reliable delivery with clear milestone accountability',
                'Client satisfaction grounded in transparent scope and handover',
              ].map((focus) => (
                <li key={focus} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="w-4 h-4 text-[#701B38] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <span>{focus}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 pt-4 border-t border-[#DAD5CF]">
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="min-h-[44px] inline-flex items-center gap-2 text-sm font-semibold text-[#701B38] hover:text-[#56132A] transition-colors"
              >
                <span>Learn More About EES</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Our Three Service Divisions */}
      <section
        ref={divisionsRef}
        aria-labelledby="divisions-heading"
        className="py-16 sm:py-20 lg:py-24 bg-[#F5F2EE]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#701B38] mb-3">
              Specialised Engineering Capabilities
            </p>
            <h2
              id="divisions-heading"
              className="font-serif text-3xl sm:text-4xl font-semibold text-[#20252B] tracking-tight"
            >
              Our Three Service Divisions
            </h2>
            <p className="mt-4 text-base text-[#58616B] leading-relaxed">
              Select a division circle below to launch its full engineering portfolio and inspect
              individual service specifications.
            </p>
          </div>

          <ServiceDivisionSelector
            scopeId="home-divisions"
            activeDivision={activeDivision}
            onSelectDivision={setActiveDivision}
            onEnquire={(divisionId, serviceName) => onOpenQuote({ divisionId, serviceName })}
          />
        </div>
      </section>

      {/* Section 4: Why Choose EES */}
      <section
        aria-labelledby="why-ees-heading"
        className="py-16 sm:py-20 bg-[#FFFFFF] border-y border-[#DAD5CF]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10 sm:mb-12">
            <SectionHeading
              kicker="The EES Standard"
              title="Why Choose Emirates Engineering Services"
              description="Built on disciplined supervision, practical engineering judgement, and dependable delivery across every site."
            />
          </div>
          <WhyChooseUs />
        </div>
      </section>

      {/* Section 5: Featured Services */}
      <section
        aria-labelledby="featured-services-heading"
        className="py-16 sm:py-20 lg:py-24 bg-[#F5F2EE]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
            <SectionHeading
              kicker="Cross-Division Highlights"
              title="Featured Services"
              description="Selected core capabilities spanning swimming pool construction, civil waterproofing and blockwork, and external interlocking paving."
            />
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 bg-[#FFFFFF] border border-[#DAD5CF] text-sm font-semibold text-[#20252B] rounded-sm hover:border-[#701B38] hover:text-[#701B38] transition-colors self-start md:self-auto whitespace-nowrap"
            >
              <span>Explore All Services</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <LayoutGroup id="home-featured-services">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {FEATURED_SERVICES.slice(0, 6).map((service) => {
                const div = SERVICE_DIVISIONS.find((d) => d.id === service.divisionId)!;
                const divTheme = DIVISION_FULLSCREEN_THEMES[service.divisionId];
                const isDimmed =
                  selectedFeaturedService !== null &&
                  selectedFeaturedService.id !== service.id;

                return (
                  <motion.article
                    key={service.id}
                    layoutId={`featured-service-shell-${service.id}`}
                    initial={false}
                    animate={{
                      opacity: isDimmed ? 0.16 : 1,
                      scale: isDimmed ? 0.96 : 1,
                    }}
                    whileHover={isDimmed ? undefined : { y: -4 }}
                    transition={{
                      layout: { duration: 0.56, ease: [0.22, 1, 0.36, 1] },
                      opacity: { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
                      scale: { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
                      y: { duration: 0.24, ease: [0.22, 1, 0.36, 1] },
                    }}
                    style={
                      {
                        borderRadius: 4,
                        borderColor: divTheme.borderHex,
                        '--div-accent': divTheme.accentHex,
                        '--div-deep': divTheme.deepAccentHex,
                      } as React.CSSProperties
                    }
                    className="group relative bg-[#FFFFFF] border overflow-hidden flex flex-col shadow-[0_2px_10px_rgba(32,37,43,0.05)] hover:shadow-[0_14px_30px_rgba(32,37,43,0.1)] hover:border-[color:var(--div-accent)] transition-[box-shadow,border-color] duration-300"
                  >
                    <motion.div
                      layoutId={`featured-service-image-${service.id}`}
                      transition={{ duration: 0.56, ease: [0.22, 1, 0.36, 1] }}
                      style={{ borderColor: divTheme.borderHex }}
                      className="w-full overflow-hidden border-b shrink-0"
                    >
                      <ServiceVisual
                        visual={service.visual}
                        title={service.name}
                        divisionId={service.divisionId}
                      />
                    </motion.div>

                    <div className="p-5 sm:p-6 flex-1 flex flex-col">
                      <p className="text-xs font-medium text-[#58616B]">
                        <span className="font-semibold" style={{ color: divTheme.accentHex }}>
                          {div.number}
                        </span>{' '}
                        · {div.name}
                      </p>
                      <h3 className="mt-1.5 font-serif text-xl font-semibold text-[#20252B]">
                        {service.name}
                      </h3>
                      <p className="mt-2 text-sm text-[#58616B] leading-relaxed flex-1">
                        {service.shortIntro}
                      </p>
                      <div className="mt-5 pt-4 border-t border-[#DAD5CF]/70 flex items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => setSelectedFeaturedService(service)}
                          className="min-h-[44px] inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[color:var(--div-accent)] group-hover:text-[color:var(--div-deep)] transition-colors after:absolute after:inset-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#701B38]"
                        >
                          <span>View Service Details</span>
                          <ArrowRight
                            className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onOpenQuote({
                              divisionId: service.divisionId,
                              serviceName: service.name,
                            });
                          }}
                          className="relative z-10 min-h-[44px] inline-flex items-center gap-1 px-2 text-xs sm:text-sm font-semibold text-[#701B38] hover:text-[#56132A] transition-colors"
                        >
                          <span>Enquire</span>
                          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>

            <ServiceDetailModal
              service={selectedFeaturedService}
              division={selectedFeaturedDivision}
              layoutIdPrefix="featured-service-"
              returnLabel="Return to Featured Services"
              onClose={() => setSelectedFeaturedService(null)}
              onEnquire={(divisionId, serviceName) =>
                onOpenQuote({ divisionId, serviceName })
              }
            />
          </LayoutGroup>
        </div>
      </section>

      {/* Section 6: Featured Projects */}
      <section
        aria-labelledby="featured-projects-heading"
        className="py-16 sm:py-20 lg:py-24 bg-[#FFFFFF] border-y border-[#DAD5CF]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
            <SectionHeading
              kicker="Illustrative Portfolio Examples"
              title="Featured Projects"
              description="Representative engineering examples demonstrating pool construction, civil works, and external paving capabilities. All showcase items are clearly labelled illustrative examples."
            />
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 bg-[#F5F2EE] border border-[#DAD5CF] text-sm font-semibold text-[#20252B] rounded-sm hover:border-[#701B38] hover:text-[#701B38] transition-colors self-start md:self-auto whitespace-nowrap"
            >
              <span>View All Projects</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <FeaturedProjects onSelectProject={onSelectProject} />
        </div>
      </section>

      {/* Section 7: AMC Preview */}
      <section aria-labelledby="amc-preview-heading" className="py-16 sm:py-20 lg:py-24 bg-[#F5F2EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
            <SectionHeading
              kicker="Preventive Pool Care"
              title="Annual Maintenance Contracts (AMC)"
              description="Structured weekly pool servicing packages designed to keep water balanced and plant-room equipment dependable. Figures below are illustrative demo rates subject to EES confirmation."
            />
            <button
              type="button"
              onClick={() => onNavigate('amc')}
              className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 bg-[#701B38] text-white text-sm font-semibold rounded-sm hover:bg-[#56132A] transition-colors self-start md:self-auto whitespace-nowrap"
            >
              <span>View All AMC Packages</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {previewPackages.map((pkg) => (
              <AMCPricingCard
                key={pkg.id}
                pkg={pkg}
                billingCycle="monthly"
                compact
                onEnquire={(pkgName) =>
                  onOpenQuote({ divisionId: 'pool', serviceName: `AMC — ${pkgName}` })
                }
              />
            ))}
          </div>
        </div>
      </section>

      {/* Section 8: Our Working Process */}
      <section
        aria-labelledby="process-heading"
        className="py-16 sm:py-20 bg-[#FFFFFF] border-y border-[#DAD5CF]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <SectionHeading
              kicker="From Consultation to Handover"
              title="Our Working Process"
              description="A structured six-stage delivery framework applied consistently across residential, hospitality, civil, and external development works."
            />
          </div>
          <ProcessTimeline />
        </div>
      </section>

      {/* Section 9: Final CTA */}
      <section aria-labelledby="final-cta-heading" className="py-16 sm:py-24 bg-[#20252B] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#D7B472] mb-3">
            Start a Conversation
          </p>
          <h2
            id="final-cta-heading"
            className="font-serif text-3xl sm:text-5xl font-semibold tracking-tight leading-tight"
          >
            Let&apos;s Build Something That Lasts.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-white/80 max-w-xl mx-auto leading-relaxed">
            Discuss your next engineering project with Emirates Engineering Services.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={() => onOpenQuote()}
              className="min-h-[48px] px-7 py-3 bg-[#701B38] text-white text-sm font-semibold tracking-wide rounded-sm border border-[#B18A45]/60 hover:bg-[#56132A] transition-colors whitespace-nowrap"
            >
              Request a Quote
            </button>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="min-h-[48px] px-7 py-3 bg-white text-[#20252B] text-sm font-semibold tracking-wide rounded-sm hover:bg-[#F5F2EE] transition-colors whitespace-nowrap"
            >
              Explore Our Services
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
