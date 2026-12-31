import React from 'react';

interface FloatingBubblesProps {
  count?: number;
  className?: string;
}

const PRESET_BUBBLES = [
  { left: '6%', top: '18%', size: 22, delay: '0s', duration: '8s' },
  { left: '16%', top: '72%', size: 14, delay: '1.2s', duration: '9.5s' },
  { left: '28%', top: '30%', size: 32, delay: '2.4s', duration: '11s' },
  { left: '42%', top: '82%', size: 18, delay: '0.8s', duration: '8.8s' },
  { left: '58%', top: '16%', size: 26, delay: '3.1s', duration: '10.2s' },
  { left: '72%', top: '64%', size: 20, delay: '1.7s', duration: '9s' },
  { left: '84%', top: '24%', size: 34, delay: '2.1s', duration: '11.4s' },
  { left: '91%', top: '76%', size: 16, delay: '0.4s', duration: '8.5s' },
  { left: '49%', top: '46%', size: 12, delay: '2.9s', duration: '9.8s' },
  { left: '12%', top: '48%', size: 24, delay: '3.7s', duration: '10.6s' },
];

export const FloatingBubbles: React.FC<FloatingBubblesProps> = ({
  count = 8,
  className = '',
}) => {
  const bubbles = PRESET_BUBBLES.slice(0, Math.min(count, PRESET_BUBBLES.length));

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {bubbles.map((b, idx) => (
        <span
          key={idx}
          className="absolute rounded-full bubble-orb opacity-70 animate-float-slow"
          style={{
            left: b.left,
            top: b.top,
            width: `${b.size}px`,
            height: `${b.size}px`,
            animationDelay: b.delay,
            animationDuration: b.duration,
          }}
        />
      ))}
    </div>
  );
};
