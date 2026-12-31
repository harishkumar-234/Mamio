import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MAMIO_ASSETS } from '../../data/assets';
import { MAMIO_CHARACTERS } from '../../data/characters/characters';
import { MamioLogo } from '../common/MamioLogo';
import { FloatingBubbles } from '../common/FloatingBubbles';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface LoadingScreenProps {
  onComplete: () => void;
}

const CRITICAL_IMAGES = [
  MAMIO_ASSETS.logo,
  ...MAMIO_CHARACTERS.map((c) => c.image),
];

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const reducedMotion = useReducedMotion();
  const [progress, setProgress] = useState(12);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    let mounted = true;
    let loadedCount = 0;
    const total = CRITICAL_IMAGES.length;

    const finishLoading = () => {
      if (!mounted) return;
      setProgress(100);
      setTimeout(() => {
        if (!mounted) return;
        setIsExiting(true);
        setTimeout(() => {
          if (mounted) onComplete();
        }, reducedMotion ? 100 : 580);
      }, reducedMotion ? 80 : 380);
    };

    const handleAssetSettled = () => {
      loadedCount += 1;
      if (!mounted) return;
      const pct = Math.min(96, Math.round((loadedCount / total) * 86) + 12);
      setProgress(pct);
      if (loadedCount >= total) {
        finishLoading();
      }
    };

    CRITICAL_IMAGES.forEach((src) => {
      const img = new Image();
      img.onload = handleAssetSettled;
      img.onerror = handleAssetSettled;
      img.src = src;
    });

    const safetyTimer = window.setTimeout(finishLoading, reducedMotion ? 900 : 2800);

    return () => {
      mounted = false;
      window.clearTimeout(safetyTimer);
    };
  }, [onComplete, reducedMotion]);

  return (
    <AnimatePresence>
      {!isExiting && (
        <motion.div
          role="status"
          aria-live="polite"
          aria-label="Entering Mamio Town"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.03,
            transition: { duration: reducedMotion ? 0.15 : 0.55, ease: 'easeInOut' },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden surface-storybook-sky px-6 text-[#14335B]"
        >
          <FloatingBubbles count={10} />

          <div className="relative z-10 flex w-full max-w-4xl flex-col items-center text-center">
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="mb-5 rounded-full border-2 border-white bg-white/85 px-5 py-1.5 text-xs font-extrabold uppercase tracking-[0.22em] text-[#087DEB] shadow-sm"
            >
              Little Bubbles, Big Smiles!
            </motion.p>

            <motion.div
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.86 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="mb-8"
            >
              <MamioLogo size="xl" glow shimmer priority />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="mb-9 grid grid-cols-3 sm:grid-cols-6 gap-3 sm:gap-5 items-end max-w-3xl rounded-3xl story-card px-5 py-4"
            >
              {MAMIO_CHARACTERS.map((char, index) => (
                <motion.div
                  key={char.id}
                  initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.08 + index * 0.05 }}
                  className="flex flex-col items-center"
                >
                  <img
                    src={char.image}
                    alt={`${char.name} — ${char.title}`}
                    className="h-14 sm:h-16 md:h-20 w-auto object-contain drop-shadow-md"
                  />
                  <span className="mt-1.5 text-[10px] font-extrabold tracking-[0.16em] text-[#14335B]">
                    {char.name}
                  </span>
                </motion.div>
              ))}
            </motion.div>

            <div className="w-full max-w-xs">
              <div className="mb-2 flex items-center justify-between text-xs font-extrabold tracking-widest text-[#14335B]">
                <span>ENTERING MAMIO TOWN</span>
                <span className="text-[#F20A75]">{progress}%</span>
              </div>
              <div className="h-3 w-full overflow-hidden rounded-full bg-white p-0.5 shadow-inner border-2 border-white">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-[#3CB5FF] via-[#42D52D] to-[#F20A75]"
                  initial={{ width: '12%' }}
                  animate={{ width: `${progress}%` }}
                  transition={{ ease: 'easeOut', duration: 0.3 }}
                />
              </div>
            </div>

            <button
              type="button"
              onClick={onComplete}
              className="mt-6 text-xs font-extrabold uppercase tracking-[0.2em] text-[#0A4DA2] hover:text-[#F20A75] transition-colors"
            >
              Enter Directly →
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
