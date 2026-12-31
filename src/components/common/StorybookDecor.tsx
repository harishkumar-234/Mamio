import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

/**
 * Multi-layer sunlit meadow grass hills with blossoms & rainbow sky glow.
 * Scrubs gently with scroll depth for a realistic parallax storybook world edge.
 */
export const MeadowDivider: React.FC<{ className?: string }> = ({ className = '' }) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !ref.current) return;
    const ctx = gsap.context(() => {
      gsap.to('.meadow-hill-back', {
        xPercent: -4,
        ease: 'none',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
      gsap.to('.meadow-hill-front', {
        xPercent: 4,
        ease: 'none',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, ref);
    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none relative w-full overflow-hidden leading-none select-none ${className}`}
    >
      <svg
        viewBox="0 0 1440 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-[108%] -ml-[4%] h-16 sm:h-24 block"
        preserveAspectRatio="none"
      >
        <path
          className="meadow-hill-back"
          d="M0,70 C240,18 480,100 760,54 C1040,8 1240,76 1440,42 L1440,120 L0,120 Z"
          fill="#68DD52"
        />
        <path
          className="meadow-hill-front"
          d="M0,92 C280,44 520,115 840,70 C1120,32 1280,96 1440,76 L1440,120 L0,120 Z"
          fill="#37BA3E"
        />
        {/* Cheerful Storybook Wildflowers */}
        <circle cx="140" cy="88" r="6" fill="#FF5C97" />
        <circle cx="140" cy="88" r="2.5" fill="#FFD12E" />
        <circle cx="385" cy="96" r="5.5" fill="#FFD12E" />
        <circle cx="385" cy="96" r="2" fill="#FFFFFF" />
        <circle cx="670" cy="92" r="6" fill="#A78BFA" />
        <circle cx="670" cy="92" r="2.5" fill="#FFD12E" />
        <circle cx="960" cy="86" r="6" fill="#FF5C97" />
        <circle cx="960" cy="86" r="2.5" fill="#FFFFFF" />
        <circle cx="1220" cy="94" r="6" fill="#FFD12E" />
        <circle cx="1220" cy="94" r="2.5" fill="#FF2E63" />
      </svg>
    </div>
  );
};

/**
 * Fluffy sunlit cloud + subtle pastel rainbow arc backdrop layer with GSAP scroll parallax.
 */
export const StorybookSkyBackdrop: React.FC<{ showRainbow?: boolean }> = ({
  showRainbow = false,
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !ref.current) return;
    const ctx = gsap.context(() => {
      gsap.to('.sky-cloud-left', {
        x: 42,
        ease: 'none',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
      gsap.to('.sky-cloud-right', {
        x: -42,
        ease: 'none',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
      gsap.to('.sky-bubble-parallax', {
        y: -75,
        ease: 'none',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.9,
        },
      });
    }, ref);
    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Optional Sunlit Rainbow Arc */}
      {showRainbow && (
        <div
          className="absolute -top-24 right-[-10%] h-[420px] w-[560px] rounded-full opacity-45 blur-[1px]"
          style={{
            background:
              'radial-gradient(circle at 50% 100%, transparent 48%, rgba(167,139,250,0.45) 52%, rgba(56,189,248,0.45) 57%, rgba(74,222,128,0.45) 62%, rgba(253,224,71,0.5) 67%, rgba(251,146,60,0.45) 72%, rgba(244,63,94,0.42) 77%, transparent 82%)',
          }}
        />
      )}

      {/* Left Fluffy Cloud */}
      <div className="sky-cloud-left absolute top-8 -left-12 h-24 w-64 rounded-full bg-white/75 blur-xl" />
      <div className="sky-cloud-left absolute top-14 left-6 h-16 w-40 rounded-full bg-white/85 blur-md" />

      {/* Right Fluffy Cloud */}
      <div className="sky-cloud-right absolute top-10 -right-12 h-28 w-72 rounded-full bg-white/75 blur-xl" />
      <div className="sky-cloud-right absolute top-16 right-8 h-16 w-44 rounded-full bg-white/85 blur-md" />

      {/* Scroll-Scrubbed Glossy Iridescent Soap Bubbles */}
      <span className="sky-bubble-parallax absolute left-[7%] top-[34%] h-12 w-12 rounded-full bubble-orb opacity-80" />
      <span className="sky-bubble-parallax absolute left-[18%] top-[72%] h-7 w-7 rounded-full bubble-orb opacity-75" />
      <span className="sky-bubble-parallax absolute right-[9%] top-[28%] h-14 w-14 rounded-full bubble-orb opacity-80" />
      <span className="sky-bubble-parallax absolute right-[20%] top-[68%] h-8 w-8 rounded-full bubble-orb opacity-75" />
      <span className="sky-bubble-parallax absolute left-[48%] top-[16%] h-6 w-6 rounded-full bubble-orb opacity-70" />
    </div>
  );
};
