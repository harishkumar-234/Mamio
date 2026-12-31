import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, ChevronRight, ShoppingBag } from 'lucide-react';
import { MAMIO_CHARACTERS } from '../../data/characters/characters';
import { getProductBySlug } from '../../data/products/products';
import { WoodSignHeading } from '../common/WoodSignHeading';
import { MeadowDivider, StorybookSkyBackdrop } from '../common/StorybookDecor';
import { PrismTiltCard } from '../common/PrismTiltCard';
import { useCart } from '../../context/CartContext/CartContext';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

const FRIEND_CARD_STYLES: Record<
  string,
  {
    archBg: string;
    ribbon: string;
    btn: string;
    nameColor: string;
  }
> = {
  raul: {
    archBg: 'from-[#FFC9D6] via-[#FFE6EC] to-[#FFF5F7]',
    ribbon: 'bg-gradient-to-b from-[#FF3B5C] to-[#D9163B]',
    btn: 'bg-gradient-to-b from-[#FF4D6D] to-[#D9163B] shadow-[0_4px_0_#9E0B26]',
    nameColor: '#E11D48',
  },
  chiyan: {
    archBg: 'from-[#B5E2FF] via-[#DCF2FF] to-[#F3FAFF]',
    ribbon: 'bg-gradient-to-b from-[#1E96FF] to-[#0867D2]',
    btn: 'bg-gradient-to-b from-[#33A1FF] to-[#0867D2] shadow-[0_4px_0_#054494]',
    nameColor: '#087DEB',
  },
  bubble: {
    archBg: 'from-[#FBC6E8] via-[#FCE4F4] to-[#FFF4FA]',
    ribbon: 'bg-gradient-to-b from-[#FF2E93] to-[#D60B6C]',
    btn: 'bg-gradient-to-b from-[#FF47A1] to-[#D60B6C] shadow-[0_4px_0_#96054A]',
    nameColor: '#F20A75',
  },
  rollo: {
    archBg: 'from-[#C2F5BD] via-[#E5FCE3] to-[#F5FFF4]',
    ribbon: 'bg-gradient-to-b from-[#3BD135] to-[#1D9A24]',
    btn: 'bg-gradient-to-b from-[#51DF4A] to-[#1D9A24] shadow-[0_4px_0_#136818]',
    nameColor: '#16A34A',
  },
  chumbo: {
    archBg: 'from-[#FFEC99] via-[#FFF6CC] to-[#FFFDF0]',
    ribbon: 'bg-gradient-to-b from-[#FFB703] to-[#E68A00]',
    btn: 'bg-gradient-to-b from-[#FFCA28] to-[#E68A00] shadow-[0_4px_0_#A66200]',
    nameColor: '#D97706',
  },
  bumper: {
    archBg: 'from-[#FFD4A8] via-[#FFECD8] to-[#FFF8F0]',
    ribbon: 'bg-gradient-to-b from-[#FF7B1C] to-[#DF5507]',
    btn: 'bg-gradient-to-b from-[#FF8C33] to-[#DF5507] shadow-[0_4px_0_#9A3904]',
    nameColor: '#EA580C',
  },
};

/**
 * Homepage Section 3 — "Our Soap Collection — Choose your favourite friend!"
 * Features realistic GSAP ScrollTrigger 3D Deck Fan-Out choreography on desktop,
 * independent inner character depth parallax, and opposing split-stage scrub reveals.
 */
export const CharacterShowcaseSection: React.FC = () => {
  const reducedMotion = useReducedMotion();
  const { addToCart } = useCart();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [spotlightIdx, setSpotlightIdx] = useState(0);

  const spotlight = MAMIO_CHARACTERS[spotlightIdx];
  const spotlightStyle = FRIEND_CARD_STYLES[spotlight.id];
  const spotlightProduct = getProductBySlug(spotlight.featuredProductSlug);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const mm = gsap.matchMedia();

    // Desktop: True 3D Stacked Deck Fan-Out Scrubbed to Scroll + Inner Diorama Parallax
    mm.add('(min-width: 1024px)', () => {
      const cards = gsap.utils.toArray<HTMLElement>('.arch-friend-card');
      cards.forEach((card, i) => {
        const offsetFromCenter = i - 2.5; // -2.5 to +2.5
        gsap.fromTo(
          card,
          {
            x: -offsetFromCenter * 52,
            y: Math.abs(offsetFromCenter) * 26 + 50,
            rotateZ: offsetFromCenter * 6.5,
            rotateX: 16,
            scale: 0.84,
            opacity: 0.2,
            transformPerspective: 1100,
          },
          {
            x: 0,
            y: 0,
            rotateZ: 0,
            rotateX: 0,
            scale: 1,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '.arch-friend-grid',
              start: 'top 95%',
              end: 'top 38%',
              scrub: 0.75,
            },
          }
        );
      });

      // Independent inner diorama parallax on each character image
      gsap.utils.toArray<HTMLElement>('.arch-char-img').forEach((img, idx) => {
        const delta = idx % 2 === 0 ? 16 : 24;
        gsap.fromTo(
          img,
          { y: delta },
          {
            y: -delta,
            ease: 'none',
            scrollTrigger: {
              trigger: '.arch-friend-grid',
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });
    });

    // Mobile/Tablet: Smooth Elastic Cascade
    mm.add('(max-width: 1023px)', () => {
      gsap.from('.arch-friend-card', {
        y: 44,
        opacity: 0,
        scale: 0.9,
        duration: 0.7,
        stagger: 0.08,
        ease: 'back.out(1.4)',
        scrollTrigger: {
          trigger: '.arch-friend-grid',
          start: 'top 84%',
          once: true,
        },
      });
    });

    // Scrubbed 3-column converging choreography for the Featured Character Spotlight Stage
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.spotlight-stage-wrap',
        { clipPath: 'inset(8% 4% 8% 4% round 2.5rem)', scale: 0.93, opacity: 0.45 },
        {
          clipPath: 'inset(0% 0% 0% 0% round 2.5rem)',
          scale: 1,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.spotlight-stage-wrap',
            start: 'top 92%',
            end: 'top 44%',
            scrub: 0.7,
          },
        }
      );

      gsap.fromTo(
        '.spotlight-signposts',
        { x: -45, opacity: 0.3 },
        {
          x: 0,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.spotlight-stage-wrap',
            start: 'top 88%',
            end: 'top 42%',
            scrub: 0.7,
          },
        }
      );

      gsap.fromTo(
        '.spotlight-copy',
        { x: 45, opacity: 0.3 },
        {
          x: 0,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.spotlight-stage-wrap',
            start: 'top 88%',
            end: 'top 42%',
            scrub: 0.7,
          },
        }
      );
    }, sectionRef);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="our-friends"
      className="relative overflow-hidden surface-storybook-sky pt-20 lg:pt-28"
    >
      <StorybookSkyBackdrop showRainbow />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 pb-16">
        <WoodSignHeading
          title="Our Soap Collection"
          subtitle="Choose your favourite friend!"
          showHearts
        />

        {/* 6-COLUMN PASTEL ARCH CHARACTER DECK (FANS OUT ON SCROLL) */}
        <div className="arch-friend-grid mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5">
          {MAMIO_CHARACTERS.map((char, idx) => {
            const style = FRIEND_CARD_STYLES[char.id];
            const isActive = idx === spotlightIdx;

            return (
              <div key={char.id} className="arch-friend-card will-change-transform">
                <PrismTiltCard className="h-full rounded-[2rem]" maxTilt={7}>
                  <div
                    onClick={() => setSpotlightIdx(idx)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSpotlightIdx(idx);
                      }
                    }}
                    className={`group flex h-full cursor-pointer flex-col overflow-hidden rounded-[2rem] border-[3px] bg-white shadow-story-card transition-all duration-300 hover:-translate-y-2 ${
                      isActive ? 'border-[#FFE15A] ring-4 ring-[#FFE15A]/60' : 'border-white'
                    }`}
                  >
                    <div
                      className={`relative flex h-44 sm:h-48 items-center justify-center bg-gradient-to-b ${style.archBg} px-3 pt-4 pb-2 overflow-hidden`}
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute top-3 left-3 h-5 w-5 rounded-full bubble-orb opacity-85"
                      />
                      <img
                        src={char.image}
                        alt={`${char.name} — ${char.title}`}
                        loading="lazy"
                        className="arch-char-img relative z-10 h-32 sm:h-36 w-auto object-contain drop-shadow-[0_12px_14px_rgba(20,51,91,0.22)] transition-transform duration-500 group-hover:scale-110 will-change-transform"
                      />
                    </div>

                    <div className={`${style.ribbon} px-3 py-2 text-center text-white shadow-inner`}>
                      <h3 className="font-display text-xl font-bold tracking-wide drop-shadow-sm">
                        {char.name.charAt(0) + char.name.slice(1).toLowerCase()}
                      </h3>
                    </div>

                    <div className="flex flex-1 flex-col items-center justify-between px-3 py-4 text-center">
                      <p className="text-xs sm:text-sm font-extrabold leading-snug text-[#14335B]">
                        {char.title}
                      </p>

                      <Link
                        to={`/shop/${char.featuredProductSlug}`}
                        onClick={(e) => e.stopPropagation()}
                        className={`mt-4 inline-flex items-center justify-center gap-1 rounded-full ${style.btn} px-4 py-1.5 text-[11px] font-extrabold text-white transition-transform hover:scale-105`}
                      >
                        View Details
                        <ChevronRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </PrismTiltCard>
              </div>
            );
          })}
        </div>

        {/* INTERACTIVE FEATURED CHARACTER SPOTLIGHT STAGE (CLIP-PATH + SPLIT SCRUB) */}
        <div className="spotlight-stage-wrap mt-16 will-change-transform">
          <div className="relative overflow-hidden rounded-[2.5rem] border-[4px] border-white bg-gradient-to-br from-[#F0FAFF] via-white to-[#FFF8EB] p-6 sm:p-10 lg:p-12 shadow-story-card">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="spotlight-signposts lg:col-span-3 order-3 lg:order-1 space-y-3 will-change-transform">
                {spotlight.worldHighlights.map((hl) => (
                  <div
                    key={hl}
                    className="flex items-start gap-2.5 rounded-2xl border-2 border-[#D99B52] bg-gradient-to-b from-[#FFF6E5] to-[#FCE4BE] px-4 py-3 shadow-[0_4px_0_#C27C2C]"
                  >
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-[#279B37] mt-0.5" />
                    <span className="text-xs sm:text-sm font-extrabold text-[#5B2B04] leading-snug">
                      {hl}
                    </span>
                  </div>
                ))}
              </div>

              <div className="lg:col-span-5 order-1 lg:order-2 flex flex-col items-center justify-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={spotlight.id}
                    initial={reducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.88, y: 14 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.92 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="relative flex items-center justify-center py-4"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-2 right-2 h-10 w-10 rounded-full bubble-orb animate-float-slow"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-4 -left-3 h-7 w-7 rounded-full bubble-orb animate-float-slow"
                      style={{ animationDelay: '1.5s' }}
                    />
                    <img
                      src={spotlight.image}
                      alt={`${spotlight.name} — ${spotlight.title}`}
                      className="relative z-10 h-60 sm:h-72 lg:h-80 w-auto object-contain drop-shadow-[0_24px_26px_rgba(20,51,91,0.24)] animate-bob-gentle"
                    />
                  </motion.div>
                </AnimatePresence>

                <div className="mt-4 flex flex-wrap justify-center gap-2">
                  {MAMIO_CHARACTERS.map((char, idx) => (
                    <button
                      key={char.id}
                      type="button"
                      onClick={() => setSpotlightIdx(idx)}
                      aria-label={`Spotlight ${char.name}`}
                      className={`rounded-2xl border-2 p-1.5 transition-all ${
                        idx === spotlightIdx
                          ? 'border-[#F20A75] bg-[#FFE6F0] scale-110 shadow-sm'
                          : 'border-[#C6F0FF] bg-white hover:border-[#087DEB]'
                      }`}
                    >
                      <img src={char.image} alt={char.name} className="h-10 w-10 object-contain" />
                    </button>
                  ))}
                </div>
              </div>

              <div className="spotlight-copy lg:col-span-4 order-2 lg:order-3 text-center lg:text-left space-y-4 will-change-transform">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={spotlight.id}
                    initial={reducedMotion ? { opacity: 1 } : { opacity: 0, x: 14 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={reducedMotion ? { opacity: 0 } : { opacity: 0, x: -10 }}
                    transition={{ duration: 0.35 }}
                    className="space-y-3"
                  >
                    <h3
                      className="font-display text-5xl sm:text-6xl font-bold leading-none drop-shadow-sm"
                      style={{ color: spotlightStyle.nameColor }}
                    >
                      {spotlight.name.charAt(0) + spotlight.name.slice(1).toLowerCase()}
                    </h3>
                    <p className="font-display text-2xl sm:text-3xl font-bold text-[#14335B]">
                      {spotlight.title}
                    </p>
                    <p className="text-sm sm:text-base font-semibold leading-relaxed text-[#36547A]">
                      {spotlight.environmentSummary}
                    </p>
                  </motion.div>
                </AnimatePresence>

                <div className="pt-2 flex flex-wrap justify-center lg:justify-start gap-3">
                  {spotlightProduct && (
                    <button
                      type="button"
                      onClick={() => addToCart(spotlightProduct, 1, true)}
                      className="btn-story-red"
                    >
                      <ShoppingBag className="h-4 w-4" />
                      Buy Now (Demo)
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  )}
                  <Link to={`/shop/${spotlight.featuredProductSlug}`} className="btn-story-blue">
                    View Soap Details
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <MeadowDivider />
    </section>
  );
};
