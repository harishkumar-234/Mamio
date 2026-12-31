import React from 'react';
import { MAMIO_ASSETS } from '../../data/assets';

interface MamioLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  glow?: boolean;
  shimmer?: boolean;
  priority?: boolean;
}

const SIZE_CLASSES: Record<NonNullable<MamioLogoProps['size']>, string> = {
  sm: 'h-9 md:h-10',
  md: 'h-12 md:h-14',
  lg: 'h-20 md:h-28',
  xl: 'h-28 sm:h-36 md:h-44',
};

/**
 * Protected original Mamio logo component.
 * Always renders the exact original image asset with object-fit: contain.
 */
export const MamioLogo: React.FC<MamioLogoProps> = ({
  className = '',
  size = 'md',
  glow = false,
  shimmer = false,
  priority = false,
}) => {
  return (
    <span
      className={`relative inline-flex items-center justify-center overflow-visible select-none ${className}`}
    >
      {glow && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-4 rounded-full bg-radial opacity-70 blur-2xl"
          style={{
            background:
              'radial-gradient(circle, rgba(216,245,255,0.45) 0%, rgba(233,215,167,0.22) 50%, transparent 72%)',
          }}
        />
      )}
      <span className="relative inline-block overflow-hidden rounded-xl">
        <img
          src={MAMIO_ASSETS.logo}
          alt="MAMIO — Official Logo"
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          className={`${SIZE_CLASSES[size]} w-auto object-contain relative z-10 drop-shadow-[0_6px_18px_rgba(13,51,54,0.32)]`}
        />
        {shimmer && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 -left-1/2 z-20 w-1/3 bg-gradient-to-r from-transparent via-white/45 to-transparent animate-shimmer-sweep"
          />
        )}
      </span>
    </span>
  );
};
