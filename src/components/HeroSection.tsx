import React from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  onExploreServices: () => void;
  onRequestQuote: () => void;
  onScrollToIntro: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreServices,
  onRequestQuote,
  onScrollToIntro,
}) => {
  return (
    <section
      aria-label="Emirates Engineering Services Hero"
      className="relative min-h-[540px] sm:min-h-[600px] lg:min-h-[680px] flex items-center overflow-hidden bg-[#20252B]"
    >
      <div className="absolute inset-0 overflow-hidden">
        <SafeImage
          src="/src/assets/images/hero_infinity_pool_1797582645106.jpg"
          alt="Luxury cantilevered infinity swimming pool and limestone terrace engineering in Dubai"
          loading="eager"
          className="w-full h-full object-cover object-center sm:object-[center_45%] hero-ken-burns"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#20252B]/90 via-[#701B38]/65 to-[#20252B]/45 sm:from-[#20252B]/85 sm:via-[#701B38]/55 sm:to-[#20252B]/30"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#20252B]/75 via-transparent to-[#20252B]/30"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#D7B472] mb-4">
            Emirates Engineering Services · UAE
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-white tracking-tight leading-[1.1]">
            Engineering Excellence. Built Around You.
          </h1>
          <p className="mt-5 text-base sm:text-lg text-white/90 leading-relaxed max-w-xl">
            Delivering dependable engineering solutions across swimming pool construction, civil
            works and external development.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
            <button
              type="button"
              onClick={onExploreServices}
              className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#701B38] text-white text-sm font-semibold tracking-wide rounded-sm border border-[#B18A45]/50 hover:bg-[#56132A] transition-colors whitespace-nowrap"
            >
              <span>Explore Our Services</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onRequestQuote}
              className="min-h-[48px] inline-flex items-center justify-center px-6 py-3 bg-white/95 text-[#20252B] text-sm font-semibold tracking-wide rounded-sm hover:bg-white transition-colors whitespace-nowrap"
            >
              Request a Quote
            </button>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={onScrollToIntro}
        aria-label="Scroll to company introduction"
        className="hidden sm:inline-flex items-center gap-2 absolute bottom-6 left-1/2 -translate-x-1/2 z-10 px-3 py-2 text-xs font-medium tracking-widest uppercase text-white/80 hover:text-white transition-colors"
      >
        <span>Scroll</span>
        <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
      </button>
    </section>
  );
};
