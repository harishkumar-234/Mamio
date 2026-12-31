import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MAMIO_ASSETS } from '../../data/assets';
import { MamioLogo } from '../common/MamioLogo';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

/**
 * Full-screen silent homepage opening featuring only Scene-4.mp4,
 * enhanced with continuous GSAP ScrollTrigger crane-zoom depth parallax
 * and a multi-layer drifting cloud curtain transition.
 */
export const CinematicOpening: React.FC = () => {
  const reducedMotion = useReducedMotion();
  const [videoFailed, setVideoFailed] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoWrapRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || reducedMotion) return;
    vid.muted = true;
    const playPromise = vid.play();
    if (playPromise) {
      playPromise.catch(() => { });
    }
  }, [reducedMotion]);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !videoWrapRef.current) return;
    const ctx = gsap.context(() => {
      gsap.to(videoWrapRef.current, {
        scale: 1.15,
        yPercent: 10,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
      gsap.to('.hero-cloud-back', {
        xPercent: -4,
        y: -16,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
      gsap.to('.hero-cloud-front', {
        xPercent: 4,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="welcome"
      aria-label="Welcome to Mamio"
      className="relative h-[100svh] w-full overflow-hidden bg-[#62CCFF]"
    >
      <div ref={videoWrapRef} className="h-full w-full will-change-transform">
        {!reducedMotion && !videoFailed ? (
          <video
            ref={videoRef}
            src={MAMIO_ASSETS.videos.scene4}
            muted
            playsInline
            autoPlay
            loop
            preload="auto"
            aria-hidden="true"
            onError={() => setVideoFailed(true)}
            className="h-full w-full object-cover object-center"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center surface-storybook-sky">
            <MamioLogo size="xl" glow priority />
          </div>
        )}
      </div>

      {/* Multi-Layer Parallax Fluffy Cloud Transition Edge */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 90"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -bottom-1 inset-x-0 z-10 w-[108%] -ml-[4%] h-12 sm:h-16 block"
      >
        <path
          className="hero-cloud-back"
          d="M0,56 C220,10 400,78 660,36 C920,-6 1120,70 1440,28 L1440,90 L0,90 Z"
          fill="rgba(255,255,255,0.68)"
        />
        <path
          className="hero-cloud-front"
          d="M0,54 C180,18 360,76 580,42 C800,10 980,74 1200,38 C1320,18 1400,48 1440,44 L1440,90 L0,90 Z"
          fill="#62CCFF"
        />
      </svg>
    </section>
  );
};
