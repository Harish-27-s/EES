import React from 'react';

interface SectionHeadingProps {
  kicker?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  light?: boolean;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  kicker,
  title,
  description,
  align = 'left',
  light = false,
}) => {
  const alignClass = align === 'center' ? 'text-center mx-auto' : 'text-left';
  const titleColor = light ? 'text-white' : 'text-[#20252B]';
  const descColor = light ? 'text-white/80' : 'text-[#58616B]';
  const kickerColor = light ? 'text-[#D7B472]' : 'text-[#701B38]';

  return (
    <div className={`max-w-3xl ${alignClass}`}>
      {kicker && (
        <p className={`text-xs font-semibold tracking-[0.16em] uppercase mb-3 ${kickerColor}`}>
          {kicker}
        </p>
      )}
      <h2
        className={`font-serif text-3xl sm:text-4xl font-semibold tracking-tight leading-tight ${titleColor}`}
      >
        {title}
      </h2>
      {description && (
        <p className={`mt-4 text-base sm:text-lg leading-relaxed ${descColor}`}>{description}</p>
      )}
    </div>
  );
};
