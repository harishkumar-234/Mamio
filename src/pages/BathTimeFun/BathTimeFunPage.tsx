import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Eye, X } from 'lucide-react';
import { BATH_TIME_FUN_CARDS, BathTimeFunCard } from '../../data/bathTimeFun/bathTimeFun';
import { WoodSignHeading } from '../../components/common/WoodSignHeading';
import { MeadowDivider, StorybookSkyBackdrop } from '../../components/common/StorybookDecor';
import { PrismTiltCard } from '../../components/common/PrismTiltCard';
import { useStoryScrollEffects } from '../../hooks/useStoryScrollEffects';
import { usePageMeta } from '../../hooks/usePageMeta';

export const BathTimeFunPage: React.FC = () => {
  usePageMeta(
    'Bath Time Fun Gallery',
    'Browse 10 cheerful Bath Time Fun gallery cards from MAMIO.'
  );

  const pageRef = useRef<HTMLDivElement | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useStoryScrollEffects(pageRef);

  const selectedCard: BathTimeFunCard | null =
    selectedIndex !== null ? BATH_TIME_FUN_CARDS[selectedIndex] : null;

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % BATH_TIME_FUN_CARDS.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + BATH_TIME_FUN_CARDS.length) % BATH_TIME_FUN_CARDS.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedIndex]);

  const handlePrev = () => {
    setSelectedIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + BATH_TIME_FUN_CARDS.length) % BATH_TIME_FUN_CARDS.length
    );
  };

  const handleNext = () => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % BATH_TIME_FUN_CARDS.length
    );
  };

  return (
    <div
      ref={pageRef}
      className="min-h-screen relative overflow-hidden surface-storybook-sky pt-28"
    >
      <StorybookSkyBackdrop showRainbow />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 pb-20">
        <WoodSignHeading title="Bath Time Fun!" />

        {/* 10 Pure Image Gallery Cards with View Button (Zero Card Text) */}
        <div
          data-scroll-stagger
          className="mt-12 grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"
        >
          {BATH_TIME_FUN_CARDS.map((card, idx) => (
            <div data-scroll-item key={card.id}>
              <PrismTiltCard className="rounded-[2rem]" maxTilt={6}>
                <article className="group flex flex-col overflow-hidden rounded-[2rem] border-[3px] border-white bg-white shadow-story-card transition-all duration-300 hover:-translate-y-1.5">
                  {/* Pure Visual Image Frame */}
                  <div
                    onClick={() => setSelectedIndex(idx)}
                    role="button"
                    tabIndex={0}
                    aria-label={`View gallery image ${idx + 1}`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedIndex(idx);
                      }
                    }}
                    className={`relative flex aspect-[4/4.2] w-full cursor-pointer items-center justify-center bg-gradient-to-b ${card.cardBg} p-5 overflow-hidden`}
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-3.5 right-3.5 h-6 w-6 rounded-full bubble-orb opacity-85"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-4 left-3.5 h-4 w-4 rounded-full bubble-orb opacity-75"
                    />
                    <img
                      src={card.image}
                      alt={card.title}
                      loading="lazy"
                      className="relative z-10 h-full w-full object-contain drop-shadow-[0_14px_18px_rgba(20,51,91,0.22)] transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  {/* Clean View Button Only */}
                  <div className="bg-white p-3.5">
                    <button
                      type="button"
                      onClick={() => setSelectedIndex(idx)}
                      className={`inline-flex w-full items-center justify-center gap-1.5 rounded-full ${card.btnClass} px-4 py-2.5 text-xs font-extrabold text-white transition-all hover:brightness-105 active:translate-y-0.5`}
                    >
                      <Eye className="h-3.5 w-3.5" />
                      View
                    </button>
                  </div>
                </article>
              </PrismTiltCard>
            </div>
          ))}
        </div>
      </div>

      <MeadowDivider />

      {/* Clean Full-Size Image Gallery Lightbox */}
      <AnimatePresence>
        {selectedCard && selectedIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Gallery image ${selectedIndex + 1}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#0A2540]/80 p-4 sm:p-6 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 10 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-[2.25rem] border-[4px] border-white bg-white shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close image viewer"
                className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-[#14335B] shadow-md hover:bg-[#FFE15A] transition-colors"
              >
                <X className="h-5 w-5" />
              </button>

              <div
                className={`relative flex min-h-[340px] sm:min-h-[500px] items-center justify-center bg-gradient-to-b ${selectedCard.cardBg} p-8 sm:p-12`}
              >
                <img
                  src={selectedCard.image}
                  alt={selectedCard.title}
                  className="max-h-[72vh] w-auto max-w-full rounded-2xl object-contain drop-shadow-[0_18px_24px_rgba(20,51,91,0.28)]"
                />

                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous image"
                  className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-b from-[#3CB5FF] to-[#087DEB] text-white shadow-btn-blue hover:brightness-105"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next image"
                  className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-b from-[#3CB5FF] to-[#087DEB] text-white shadow-btn-blue hover:brightness-105"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
