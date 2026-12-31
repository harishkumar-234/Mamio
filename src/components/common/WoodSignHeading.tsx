import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Heart, Leaf } from 'lucide-react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

interface WoodSignHeadingProps {
  title: string;
  subtitle?: string;
  align?: 'center' | 'left';
  showHearts?: boolean;
  className?: string;
}

/**
 * Hand-carved Wooden Storybook Signboard with decorative leaves, brass rivets,
 * and realistic 3D GSAP ScrollTrigger elastic swing-in physics.
 */
export const WoodSignHeading: React.FC<WoodSignHeadingProps> = ({
  title,
  subtitle,
  align = 'center',
  showHearts = false,
  className = '',
}) => {
  const signRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !signRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        signRef.current,
        {
          rotateX: -34,
          y: -18,
          scale: 0.92,
          opacity: 0,
          transformOrigin: 'top center',
        },
        {
          rotateX: 0,
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 0.95,
          ease: 'elastic.out(1, 0.62)',
          scrollTrigger: {
            trigger: signRef.current,
            start: 'top 86%',
            once: true,
          },
        }
      );
    }, signRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  const alignClasses = align === 'center' ? 'items-center text-center mx-auto' : 'items-start text-left';

  return (
    <div className={`flex flex-col ${alignClasses} ${className}`} style={{ perspective: '900px' }}>
      <div ref={signRef} className="relative inline-flex items-center">
        {/* Left & Right Decorative Storybook Leaves */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -left-5 -top-3 flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#66EB4B] to-[#1FA11A] text-white shadow-md -rotate-45"
        >
          <Leaf className="h-5 w-5 fill-current" />
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-5 -bottom-2 flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#66EB4B] to-[#1FA11A] text-white shadow-md rotate-[135deg]"
        >
          <Leaf className="h-5 w-5 fill-current" />
        </span>

        {/* Carved Timber Plank */}
        <div className="wood-signboard relative rounded-[1.35rem] px-8 sm:px-11 py-3.5 sm:py-4">
          {/* Corner Brass Rivets */}
          <span aria-hidden="true" className="absolute left-3 top-3 h-2.5 w-2.5 rounded-full bg-[#FFE17D] border border-[#7D3E0D] shadow-inner" />
          <span aria-hidden="true" className="absolute right-3 top-3 h-2.5 w-2.5 rounded-full bg-[#FFE17D] border border-[#7D3E0D] shadow-inner" />
          <span aria-hidden="true" className="absolute left-3 bottom-3 h-2.5 w-2.5 rounded-full bg-[#FFE17D] border border-[#7D3E0D] shadow-inner" />
          <span aria-hidden="true" className="absolute right-3 bottom-3 h-2.5 w-2.5 rounded-full bg-[#FFE17D] border border-[#7D3E0D] shadow-inner" />

          <h2 className="font-display text-2xl sm:text-4xl lg:text-[2.6rem] font-bold tracking-tight text-white drop-shadow-[0_3px_0_rgba(104,44,6,0.85)]">
            {title}
          </h2>
        </div>
      </div>

      {subtitle && (
        <p className="mt-5 inline-flex items-center gap-2 text-sm sm:text-base lg:text-lg font-bold text-[#14335B] max-w-2xl">
          {showHearts && <Heart className="h-4 w-4 fill-[#F20A75] text-[#F20A75] shrink-0" />}
          <span>{subtitle}</span>
          {showHearts && <Heart className="h-4 w-4 fill-[#F20A75] text-[#F20A75] shrink-0" />}
        </p>
      )}
    </div>
  );
};
