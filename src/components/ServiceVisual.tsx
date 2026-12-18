import React from 'react';
import { DivisionId, ServiceVisualKey } from '../data/services';
import { SafeImage } from './SafeImage';

interface ServiceVisualProps {
  visual: ServiceVisualKey;
  title: string;
  divisionId: DivisionId;
  containerClassName?: string;
  imageClassName?: string;
}

const PHOTO_MAP: Partial<Record<ServiceVisualKey, string>> = {
  'photo-hero-pool': '/src/assets/images/hero_infinity_pool_1797582645106.jpg',
  'photo-resort-pool': '/src/assets/images/division_pool_engineering_1797582646069.jpg',
  'photo-villa-pool': '/src/assets/images/project_villa_pool_1797582646175.jpg',
  'photo-mep-plant': '/src/assets/images/pool_mep_equipment_1797582648820.jpg',
  'photo-civil-site': '/src/assets/images/division_civil_works_1797582646641.jpg',
  'photo-pavement-site': '/src/assets/images/division_pavement_works_1797582646912.jpg',
};

const PALETTE: Record<DivisionId, { bg: string; grid: string; stroke: string; accent: string; fill: string }> = {
  pool: {
    bg: '#EAF3F7',
    grid: '#D4E4ED',
    stroke: '#163B52',
    accent: '#287FA3',
    fill: '#FFFFFF',
  },
  civil: {
    bg: '#E8E8E5',
    grid: '#D6D5D0',
    stroke: '#343A40',
    accent: '#A78B65',
    fill: '#FFFFFF',
  },
  pavement: {
    bg: '#E7EEE5',
    grid: '#D5DDD3',
    stroke: '#294B35',
    accent: '#527B59',
    fill: '#FFFFFF',
  },
};

export const ServiceVisual: React.FC<ServiceVisualProps> = ({
  visual,
  title,
  divisionId,
  containerClassName = 'aspect-[16/10]',
  imageClassName = 'transition-transform duration-500 group-hover:scale-[1.04]',
}) => {
  const photoSrc = PHOTO_MAP[visual];
  if (photoSrc) {
    return (
      <div className={`relative w-full overflow-hidden bg-[#EAE7E2] ${containerClassName}`}>
        <SafeImage
          src={photoSrc}
          alt={title}
          loading="lazy"
          className={`w-full h-full object-cover ${imageClassName}`}
        />
      </div>
    );
  }

  const p = PALETTE[divisionId];

  return (
    <div
      className={`relative w-full overflow-hidden flex items-center justify-center ${containerClassName}`}
      style={{ backgroundColor: p.bg }}
      role="img"
      aria-label={`${title} engineering schematic`}
    >
      <svg
        viewBox="0 0 400 250"
        className="w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <pattern id={`grid-${visual}`} width="25" height="25" patternUnits="userSpaceOnUse">
            <path d="M 25 0 L 0 0 0 25" fill="none" stroke={p.grid} strokeWidth="0.75" />
          </pattern>
        </defs>
        <rect width="400" height="250" fill={`url(#grid-${visual})`} />
        {/* Architectural border frame */}
        <rect x="16" y="16" width="368" height="218" fill="none" stroke={p.grid} strokeWidth="1" />

        {visual === 'svg-pool-design' && (
          <g>
            <rect x="65" y="55" width="220" height="125" fill={p.fill} stroke={p.stroke} strokeWidth="2" />
            <rect x="78" y="68" width="194" height="99" fill="none" stroke={p.stroke} strokeWidth="1" strokeDasharray="4 3" />
            <path d="M 285 95 H 335 V 150 H 285" fill={p.fill} stroke={p.accent} strokeWidth="2" />
            <line x1="65" y1="38" x2="285" y2="38" stroke={p.accent} strokeWidth="1.2" />
            <line x1="65" y1="33" x2="65" y2="43" stroke={p.accent} strokeWidth="1.2" />
            <line x1="285" y1="33" x2="285" y2="43" stroke={p.accent} strokeWidth="1.2" />
            <circle cx="95" cy="95" r="8" fill="none" stroke={p.accent} strokeWidth="1.5" />
            <circle cx="250" cy="145" r="8" fill="none" stroke={p.accent} strokeWidth="1.5" />
          </g>
        )}

        {visual === 'svg-pool-maintenance' && (
          <g>
            <rect x="60" y="125" width="280" height="60" fill={p.fill} stroke={p.stroke} strokeWidth="1.75" />
            <path d="M 60 140 Q 105 130 150 140 T 240 140 T 340 140" fill="none" stroke={p.stroke} strokeWidth="1.5" />
            <circle cx="145" cy="85" r="24" fill={p.fill} stroke={p.accent} strokeWidth="2" />
            <path d="M 145 68 V 85 L 157 93" fill="none" stroke={p.stroke} strokeWidth="2" strokeLinecap="round" />
            <rect x="210" y="65" width="90" height="40" rx="2" fill={p.fill} stroke={p.stroke} strokeWidth="1.5" />
            <line x1="224" y1="80" x2="284" y2="80" stroke={p.accent} strokeWidth="2" />
            <line x1="224" y1="92" x2="268" y2="92" stroke={p.stroke} strokeWidth="1.5" />
          </g>
        )}

        {visual === 'svg-pool-cleaning' && (
          <g>
            <path d="M 55 170 H 345" stroke={p.stroke} strokeWidth="2" />
            <path d="M 55 110 Q 125 98 200 110 T 345 110" fill="none" stroke={p.stroke} strokeWidth="1.5" />
            <rect x="55" y="110" width="290" height="60" fill={p.fill} fillOpacity="0.65" />
            <line x1="120" y1="48" x2="220" y2="162" stroke={p.accent} strokeWidth="2.5" strokeLinecap="round" />
            <rect x="200" y="158" width="44" height="10" rx="2" fill={p.stroke} />
            <circle cx="275" cy="135" r="4" fill={p.accent} />
            <circle cx="295" cy="126" r="3" fill={p.stroke} />
            <circle cx="288" cy="146" r="3.5" fill={p.stroke} />
          </g>
        )}

        {visual === 'svg-pool-lighting' && (
          <g>
            <rect x="55" y="85" width="290" height="105" fill={p.fill} stroke={p.stroke} strokeWidth="1.75" />
            <circle cx="115" cy="140" r="14" fill="none" stroke={p.accent} strokeWidth="2" />
            <path d="M 129 133 L 195 115 M 129 140 L 200 140 M 129 147 L 195 165" stroke={p.accent} strokeWidth="1.5" strokeDasharray="3 3" />
            <circle cx="285" cy="140" r="14" fill="none" stroke={p.accent} strokeWidth="2" />
            <path d="M 271 133 L 205 115 M 271 140 L 200 140 M 271 147 L 205 165" stroke={p.stroke} strokeWidth="1.5" strokeDasharray="3 3" />
            <path d="M 75 85 V 58 H 100" fill="none" stroke={p.stroke} strokeWidth="2" strokeLinecap="round" />
          </g>
        )}

        {visual === 'svg-pool-automation' && (
          <g>
            <rect x="125" y="48" width="150" height="154" rx="4" fill={p.fill} stroke={p.stroke} strokeWidth="2" />
            <rect x="145" y="66" width="110" height="58" fill={p.bg} stroke={p.accent} strokeWidth="1.5" />
            <polyline points="155,105 178,86 198,96 225,76 245,84" fill="none" stroke={p.stroke} strokeWidth="2" />
            <circle cx="160" cy="152" r="10" fill="none" stroke={p.accent} strokeWidth="1.75" />
            <circle cx="200" cy="152" r="10" fill="none" stroke={p.stroke} strokeWidth="1.75" />
            <circle cx="240" cy="152" r="10" fill="none" stroke={p.stroke} strokeWidth="1.75" />
            <line x1="75" y1="125" x2="125" y2="125" stroke={p.accent} strokeWidth="1.5" />
            <line x1="275" y1="125" x2="325" y2="125" stroke={p.accent} strokeWidth="1.5" />
          </g>
        )}

        {visual === 'svg-pool-leak' && (
          <g>
            <rect x="65" y="75" width="270" height="105" fill={p.fill} stroke={p.stroke} strokeWidth="1.75" />
            <path d="M 100 180 V 205 H 300 V 180" fill="none" stroke={p.stroke} strokeWidth="2" />
            <circle cx="200" cy="205" r="16" fill="none" stroke={p.accent} strokeWidth="1.75" strokeDasharray="3 2" />
            <circle cx="200" cy="205" r="6" fill={p.accent} />
            <circle cx="200" cy="105" r="22" fill={p.bg} stroke={p.accent} strokeWidth="2" />
            <line x1="200" y1="105" x2="213" y2="92" stroke={p.stroke} strokeWidth="2" strokeLinecap="round" />
          </g>
        )}

        {visual === 'svg-pool-commissioning' && (
          <g>
            <rect x="95" y="45" width="210" height="160" fill={p.fill} stroke={p.stroke} strokeWidth="1.75" />
            <line x1="125" y1="82" x2="275" y2="82" stroke={p.stroke} strokeWidth="1.5" />
            <line x1="125" y1="115" x2="275" y2="115" stroke={p.stroke} strokeWidth="1.5" />
            <line x1="125" y1="148" x2="275" y2="148" stroke={p.stroke} strokeWidth="1.5" />
            <polyline points="118,82 124,88 134,74" fill="none" stroke={p.accent} strokeWidth="2.2" transform="translate(-18,0)" />
            <polyline points="118,115 124,121 134,107" fill="none" stroke={p.accent} strokeWidth="2.2" transform="translate(-18,0)" />
            <polyline points="118,148 124,154 134,140" fill="none" stroke={p.accent} strokeWidth="2.2" transform="translate(-18,0)" />
            <rect x="125" y="170" width="90" height="16" fill="none" stroke={p.accent} strokeWidth="1.5" />
          </g>
        )}

        {visual === 'svg-pool-amc' && (
          <g>
            <rect x="75" y="55" width="250" height="140" fill={p.fill} stroke={p.stroke} strokeWidth="1.75" />
            <line x1="75" y1="90" x2="325" y2="90" stroke={p.accent} strokeWidth="1.5" />
            <line x1="158" y1="90" x2="158" y2="195" stroke={p.grid} strokeWidth="1.5" />
            <line x1="242" y1="90" x2="242" y2="195" stroke={p.grid} strokeWidth="1.5" />
            <circle cx="116" cy="142" r="14" fill="none" stroke={p.stroke} strokeWidth="1.75" />
            <circle cx="200" cy="142" r="14" fill="none" stroke={p.accent} strokeWidth="2" />
            <circle cx="284" cy="142" r="14" fill="none" stroke={p.stroke} strokeWidth="1.75" />
          </g>
        )}

        {visual === 'svg-civil-waterproofing' && (
          <g>
            <rect x="65" y="150" width="270" height="45" fill={p.fill} stroke={p.stroke} strokeWidth="1.75" />
            <path d="M 65 135 H 335" stroke={p.accent} strokeWidth="4" />
            <path d="M 65 122 H 335" stroke={p.stroke} strokeWidth="2" strokeDasharray="6 3" />
            <rect x="65" y="70" width="45" height="80" fill={p.fill} stroke={p.stroke} strokeWidth="1.75" />
            <path d="M 110 70 V 135 L 124 150" fill="none" stroke={p.accent} strokeWidth="2.5" />
            <path d="M 180 78 V 108 M 172 100 L 180 108 L 188 100" fill="none" stroke={p.stroke} strokeWidth="1.75" />
            <path d="M 250 78 V 108 M 242 100 L 250 108 L 258 100" fill="none" stroke={p.stroke} strokeWidth="1.75" />
          </g>
        )}

        {visual === 'svg-civil-mep' && (
          <g>
            <rect x="65" y="55" width="270" height="140" fill={p.fill} stroke={p.grid} strokeWidth="1.5" />
            <path d="M 85 90 H 240 V 165 H 315" fill="none" stroke={p.stroke} strokeWidth="3" />
            <path d="M 85 118 H 210 V 180" fill="none" stroke={p.accent} strokeWidth="2.2" />
            <rect x="250" y="70" width="58" height="58" fill={p.bg} stroke={p.stroke} strokeWidth="1.75" />
            <circle cx="145" cy="90" r="8" fill={p.bg} stroke={p.accent} strokeWidth="2" />
            <circle cx="145" cy="118" r="7" fill={p.bg} stroke={p.stroke} strokeWidth="2" />
          </g>
        )}

        {visual === 'svg-civil-general' && (
          <g>
            <rect x="65" y="155" width="270" height="35" fill={p.fill} stroke={p.stroke} strokeWidth="1.75" />
            <rect x="115" y="85" width="45" height="70" fill={p.fill} stroke={p.stroke} strokeWidth="1.75" />
            <rect x="240" y="85" width="45" height="70" fill={p.fill} stroke={p.stroke} strokeWidth="1.75" />
            <rect x="100" y="65" width="200" height="20" fill={p.bg} stroke={p.accent} strokeWidth="2" />
            <line x1="65" y1="204" x2="335" y2="204" stroke={p.accent} strokeWidth="1.2" strokeDasharray="4 4" />
          </g>
        )}

        {visual === 'svg-pavement-kerbstone' && (
          <g>
            <rect x="55" y="158" width="290" height="34" fill={p.fill} stroke={p.stroke} strokeWidth="1.5" />
            <path d="M 165 65 H 218 L 230 158 H 165 Z" fill={p.bg} stroke={p.accent} strokeWidth="2.2" />
            <path d="M 150 158 H 245 V 175 H 150 Z" fill={p.fill} stroke={p.stroke} strokeWidth="1.5" />
            <path d="M 230 125 L 255 158 H 230 Z" fill={p.accent} fillOpacity="0.35" stroke={p.accent} strokeWidth="1.5" />
            <rect x="55" y="128" width="110" height="30" fill={p.fill} stroke={p.stroke} strokeWidth="1.5" />
          </g>
        )}

        {visual === 'svg-pavement-external' && (
          <g>
            <rect x="65" y="65" width="270" height="120" fill={p.fill} stroke={p.stroke} strokeWidth="1.75" />
            <line x1="65" y1="105" x2="335" y2="105" stroke={p.stroke} strokeWidth="1.2" />
            <line x1="65" y1="145" x2="335" y2="145" stroke={p.stroke} strokeWidth="1.2" />
            <line x1="155" y1="65" x2="155" y2="105" stroke={p.stroke} strokeWidth="1.2" />
            <line x1="245" y1="65" x2="245" y2="105" stroke={p.stroke} strokeWidth="1.2" />
            <line x1="110" y1="105" x2="110" y2="145" stroke={p.accent} strokeWidth="1.5" />
            <line x1="200" y1="105" x2="200" y2="145" stroke={p.accent} strokeWidth="1.5" />
            <line x1="290" y1="105" x2="290" y2="145" stroke={p.accent} strokeWidth="1.5" />
            <line x1="155" y1="145" x2="155" y2="185" stroke={p.stroke} strokeWidth="1.2" />
            <line x1="245" y1="145" x2="245" y2="185" stroke={p.stroke} strokeWidth="1.2" />
          </g>
        )}
      </svg>
    </div>
  );
};
