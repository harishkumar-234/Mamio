import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

interface BubbleSpec {
  left: string;
  top: string;
  size: number;
  depth: number; // higher = moves faster with scroll velocity
  blur: number;
  opacity: number;
}

const ATMOSPHERE_BUBBLES: BubbleSpec[] = [
  { left: '4%', top: '18%', size: 44, depth: 1.6, blur: 1, opacity: 0.42 },
  { left: '14%', top: '64%', size: 22, depth: 0.85, blur: 0, opacity: 0.55 },
  { left: '26%', top: '34%', size: 16, depth: 0.6, blur: 0, opacity: 0.48 },
  { left: '78%', top: '22%', size: 36, depth: 1.35, blur: 0.5, opacity: 0.45 },
  { left: '89%', top: '54%', size: 52, depth: 1.9, blur: 1.5, opacity: 0.36 },
  { left: '92%', top: '82%', size: 24, depth: 1.0, blur: 0, opacity: 0.52 },
  { left: '8%', top: '88%', size: 30, depth: 1.2, blur: 0.5, opacity: 0.46 },
  { left: '62%', top: '76%', size: 18, depth: 0.75, blur: 0, opacity: 0.42 },
];

/**
 * Global realistic scroll-velocity soap bubble atmosphere.
 * Responds dynamically to scroll velocity with fluid inertia, rising faster when scrolling down
 * and gently bobbing with natural buoyancy when scrolling pauses.
 */
export const GlobalScrollBubbles: React.FC = () => {
  const reducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (reducedMotion || !containerRef.current) return;

    const nodes = Array.from(
      containerRef.current.querySelectorAll<HTMLElement>('.global-velocity-bubble')
    );
    if (nodes.length === 0) return;

    const offsets = nodes.map(() => 0);
    let smoothVelocity = 0;
    let lastScrollY = window.scrollY;
    let rafId = 0;

    const tick = (time: number) => {
      const currentY = window.scrollY;
      const rawVel = Math.max(-90, Math.min(90, currentY - lastScrollY));
      lastScrollY = currentY;
      // Smooth spring-damped fluid velocity
      smoothVelocity += (rawVel - smoothVelocity) * 0.11;

      const t = time * 0.001;
      const vh = window.innerHeight || 900;

      for (let i = 0; i < nodes.length; i++) {
        const depth = ATMOSPHERE_BUBBLES[i].depth;
        // Natural upward buoyancy + scroll-velocity thrust
        offsets[i] -= 0.22 * depth + smoothVelocity * 0.42 * depth;
        // Wrap smoothly around viewport height
        if (offsets[i] < -vh * 1.15) offsets[i] += vh * 1.3;
        if (offsets[i] > vh * 0.35) offsets[i] -= vh * 1.3;

        const swayX = Math.sin(t * (0.7 + depth * 0.25) + i * 1.7) * (10 + depth * 6);
        const stretch = 1 + Math.min(0.14, Math.abs(smoothVelocity) * 0.003 * depth);
        const squash = 1 / Math.sqrt(stretch);

        nodes[i].style.transform = `translate3d(${swayX.toFixed(1)}px, ${offsets[i].toFixed(1)}px, 0) scale(${squash.toFixed(3)}, ${stretch.toFixed(3)})`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[35] overflow-hidden select-none"
    >
      {ATMOSPHERE_BUBBLES.map((b, idx) => (
        <span
          key={idx}
          className="global-velocity-bubble absolute rounded-full bubble-orb will-change-transform"
          style={{
            left: b.left,
            top: b.top,
            width: `${b.size}px`,
            height: `${b.size}px`,
            opacity: b.opacity,
            filter: b.blur ? `blur(${b.blur}px)` : undefined,
          }}
        />
      ))}
    </div>
  );
};
