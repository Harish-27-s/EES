import React from 'react';

interface EESLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
}

export const EESLogo: React.FC<EESLogoProps> = ({ variant = 'dark', compact = false }) => {
  const textColor = variant === 'light' ? 'text-white' : 'text-[#20252B]';
  const subColor = variant === 'light' ? 'text-white/75' : 'text-[#58616B]';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <svg
        width="30"
        height="30"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M16 2.5L29.5 16L16 29.5L2.5 16L16 2.5Z"
          stroke="#B18A45"
          strokeWidth="1.75"
        />
        <path
          d="M16 7.5L24.5 16L16 24.5L7.5 16L16 7.5Z"
          stroke="#B18A45"
          strokeWidth="1"
          strokeOpacity="0.65"
        />
        <rect x="14.25" y="14.25" width="3.5" height="3.5" transform="rotate(45 16 14.25)" fill="#B18A45" />
      </svg>
      <span className="inline-flex items-baseline gap-2">
        <span className={`font-serif text-xl font-bold tracking-tight ${textColor}`}>EES</span>
        {!compact && (
          <span className={`hidden xl:inline text-xs font-medium tracking-wide ${subColor}`}>
            Emirates Engineering Services
          </span>
        )}
      </span>
    </span>
  );
};
