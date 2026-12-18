import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { DivisionId, EngineeringService } from '../data/services';
import { ServiceVisual } from './ServiceVisual';

export interface DivisionThemePalette {
  bgHex: string;
  surfaceHex: string;
  softSurfaceHex: string;
  borderHex: string;
  headingHex: string;
  primaryTextHex: string;
  secondaryTextHex: string;
  accentHex: string;
  deepAccentHex: string;
  premiumAccentHex: string;
  ringClass: string;
}

export const DIVISION_FULLSCREEN_THEMES: Record<DivisionId, DivisionThemePalette> = {
  pool: {
    bgHex: '#EBF4F8',
    surfaceHex: '#FFFFFF',
    softSurfaceHex: '#DCECF4',
    borderHex: '#C9DDE8',
    headingHex: '#163B52',
    primaryTextHex: '#20252B',
    secondaryTextHex: '#4E5D6B',
    accentHex: '#287FA3',
    deepAccentHex: '#163B52',
    premiumAccentHex: '#B18A45',
    ringClass: 'focus-visible:outline-[#287FA3]',
  },
  civil: {
    bgHex: '#ECECE9',
    surfaceHex: '#FFFFFF',
    softSurfaceHex: '#E0E1DD',
    borderHex: '#CDCECA',
    headingHex: '#25292E',
    primaryTextHex: '#25292E',
    secondaryTextHex: '#595F66',
    accentHex: '#586068',
    deepAccentHex: '#2E343A',
    premiumAccentHex: '#A78B65',
    ringClass: 'focus-visible:outline-[#2E343A]',
  },
  pavement: {
    bgHex: '#EBF2E9',
    surfaceHex: '#FFFFFF',
    softSurfaceHex: '#DAE7D7',
    borderHex: '#C7D8C3',
    headingHex: '#244530',
    primaryTextHex: '#232E26',
    secondaryTextHex: '#516054',
    accentHex: '#3E6B47',
    deepAccentHex: '#244530',
    premiumAccentHex: '#B18A45',
    ringClass: 'focus-visible:outline-[#244530]',
  },
};

interface ServiceCardProps {
  service: EngineeringService;
  divisionName: string;
  theme: DivisionThemePalette;
  isDimmed: boolean;
  onSelect: (service: EngineeringService) => void;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({
  service,
  divisionName,
  theme,
  isDimmed,
  onSelect,
}) => {
  return (
    <motion.button
      type="button"
      layoutId={`service-shell-${service.id}`}
      onClick={() => onSelect(service)}
      aria-label={`Inspect ${service.name} details`}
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
          backgroundColor: theme.surfaceHex,
          borderColor: theme.borderHex,
          '--div-accent': theme.accentHex,
          '--div-deep': theme.deepAccentHex,
        } as React.CSSProperties
      }
      className={`group w-full text-left overflow-hidden flex flex-col border shadow-[0_2px_10px_rgba(32,37,43,0.05)] hover:shadow-[0_14px_30px_rgba(32,37,43,0.1)] hover:border-[color:var(--div-accent)] transition-[box-shadow,border-color] duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 ${theme.ringClass}`}
    >
      <motion.div
        layoutId={`service-image-${service.id}`}
        transition={{ duration: 0.56, ease: [0.22, 1, 0.36, 1] }}
        style={{ borderColor: theme.borderHex }}
        className="w-full overflow-hidden border-b shrink-0"
      >
        <ServiceVisual
          visual={service.visual}
          title={service.name}
          divisionId={service.divisionId}
        />
      </motion.div>

      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between w-full">
        <div>
          <div
            className="flex items-center gap-2 text-xs font-medium mb-2"
            style={{ color: theme.secondaryTextHex }}
          >
            <span className="font-semibold" style={{ color: theme.accentHex }}>
              {divisionName}
            </span>
            <span aria-hidden="true">·</span>
            <span>Service {service.code}</span>
          </div>

          <motion.h3
            layout="position"
            className="font-serif text-xl font-semibold leading-snug"
            style={{ color: theme.headingHex }}
          >
            {service.name}
          </motion.h3>

          <p
            className="mt-2.5 text-sm leading-relaxed"
            style={{ color: theme.secondaryTextHex }}
          >
            {service.shortIntro}
          </p>
        </div>

        <div
          style={{ borderColor: theme.borderHex }}
          className="mt-5 pt-4 border-t flex items-center justify-between gap-3 w-full"
        >
          <span className="text-xs sm:text-sm font-semibold text-[color:var(--div-accent)] group-hover:text-[color:var(--div-deep)] transition-colors duration-200">
            Explore Service Details
          </span>
          <ArrowUpRight
            className="w-4 h-4 text-[color:var(--div-accent)] group-hover:text-[color:var(--div-deep)] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </div>
      </div>
    </motion.button>
  );
};
