import React from 'react';
import { WoodSignHeading } from './WoodSignHeading';

interface SectionHeadingProps {
  kicker?: string;
  title: string;
  italicWord?: string;
  subtitle?: string;
  align?: 'left' | 'center';
  theme?: 'light' | 'dark';
  chapterNumber?: string;
  useWoodSign?: boolean;
}

/**
 * Storybook section heading supporting both the iconic Carved Wood Signboard
 * and clean bold Fredoka storybook headings across all pages.
 */
export const SectionHeading: React.FC<SectionHeadingProps> = ({
  kicker,
  title,
  subtitle,
  align = 'center',
  useWoodSign = true,
}) => {
  if (useWoodSign) {
    return (
      <WoodSignHeading
        title={title}
        subtitle={subtitle || kicker}
        align={align}
        showHearts={align === 'center'}
      />
    );
  }

  const alignClass =
    align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start';

  return (
    <div className={`flex flex-col max-w-3xl ${alignClass}`}>
      {kicker && (
        <span className="editorial-kicker mb-3 rounded-full border-2 border-white bg-white/85 px-4 py-1 text-[#087DEB] shadow-sm">
          {kicker}
        </span>
      )}
      <h2 className="display-section font-bold text-[#14335B]">{title}</h2>
      {subtitle && (
        <p className="mt-3 text-base sm:text-lg font-semibold leading-relaxed text-[#2C5282] max-w-2xl">
          {subtitle}
        </p>
      )}
    </div>
  );
};
