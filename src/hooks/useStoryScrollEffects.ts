import { useEffect, RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from './useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

/**
 * Universal high-end GSAP ScrollTrigger choreography engine for any page container.
 * Declarative data attributes enable realistic, continuous scroll-scrubbed motion:
 * - [data-scroll-unfold]      : 3D perspective unfold (rotateX + scale + y scrubbed smoothly)
 * - [data-scroll-clip]        : Apple-style clip-path curtain reveal scrubbed by scroll
 * - [data-scroll-float="..."] : Continuous vertical parallax depth layer (numeric speed)
 * - [data-scroll-split-left]  : Smooth scrubbed glide-in from left with gentle tilt
 * - [data-scroll-split-right] : Smooth scrubbed glide-in from right with gentle tilt
 * - [data-scroll-stagger]     : Elastic 3D cascade reveal on child [data-scroll-item] nodes
 */
export function useStoryScrollEffects(
  scopeRef: RefObject<HTMLElement | null>,
  deps: unknown[] = []
) {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !scopeRef.current) return;

    const ctx = gsap.context(() => {
      // 1. 3D Perspective Unfold Cards
      gsap.utils.toArray<HTMLElement>('[data-scroll-unfold]').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 58, scale: 0.92, rotateX: 9, opacity: 0.35, transformPerspective: 1100 },
          {
            y: 0,
            scale: 1,
            rotateX: 0,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top 94%',
              end: 'top 46%',
              scrub: 0.65,
            },
          }
        );
      });

      // 2. Smooth Clip-Path Curtain Reveals
      gsap.utils.toArray<HTMLElement>('[data-scroll-clip]').forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: 'inset(10% 5% 10% 5% round 2.5rem)', scale: 0.94, opacity: 0.5 },
          {
            clipPath: 'inset(0% 0% 0% 0% round 2.5rem)',
            scale: 1,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top 92%',
              end: 'top 42%',
              scrub: 0.7,
            },
          }
        );
      });

      // 3. Continuous Multi-Speed Parallax Depth Layers
      gsap.utils.toArray<HTMLElement>('[data-scroll-float]').forEach((el) => {
        const speed = Number(el.dataset.scrollFloat || '26');
        gsap.fromTo(
          el,
          { y: speed },
          {
            y: -speed,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });

      // 4. Opposing Scrubbed Split Panels
      gsap.utils.toArray<HTMLElement>('[data-scroll-split-left]').forEach((el) => {
        gsap.fromTo(
          el,
          { x: -56, rotate: -2, opacity: 0.25 },
          {
            x: 0,
            rotate: 0,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top 94%',
              end: 'top 48%',
              scrub: 0.7,
            },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>('[data-scroll-split-right]').forEach((el) => {
        gsap.fromTo(
          el,
          { x: 56, rotate: 2, opacity: 0.25 },
          {
            x: 0,
            rotate: 0,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top 94%',
              end: 'top 48%',
              scrub: 0.7,
            },
          }
        );
      });

      // 5. Staggered Elastic Cascade Groups
      gsap.utils.toArray<HTMLElement>('[data-scroll-stagger]').forEach((group) => {
        const items = group.querySelectorAll('[data-scroll-item]');
        if (items.length === 0) return;
        gsap.fromTo(
          items,
          { y: 48, scale: 0.88, opacity: 0 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.75,
            stagger: 0.075,
            ease: 'back.out(1.4)',
            scrollTrigger: {
              trigger: group,
              start: 'top 84%',
              once: true,
            },
          }
        );
      });
    }, scopeRef);

    // Refresh ScrollTrigger cleanly after lazy content paints
    const refreshId = window.setTimeout(() => ScrollTrigger.refresh(), 180);

    return () => {
      window.clearTimeout(refreshId);
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reducedMotion, ...deps]);
}
