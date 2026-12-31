import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronRight, Compass, Heart, Plus, ShoppingBag, Sparkles, Star } from 'lucide-react';
import { MAMIO_ASSETS } from '../../data/assets';
import { CharacterId, MAMIO_CHARACTERS, MamioCharacter } from '../../data/characters/characters';
import { getProductBySlug } from '../../data/products/products';
import { useCart } from '../../context/CartContext/CartContext';
import { WebGLBubbleOverlay } from './WebGLBubbleOverlay';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

interface MapPlacement {
  left: string;
  top: string;
  widthClass: string;
  plaqueBg: string;
  plaqueBorder: string;
  plaqueShadow: string;
  icon: 'heart' | 'star' | 'rainbow' | 'plus';
  zIndex: number;
}

/**
 * Pixel-calibrated percentage coordinates locked to the natural aspect ratio of
 * public/assets/Explore BG Image.webp so all six original characters sit naturally
 * on the island's roads and central star plaza across desktop, tablet, and mobile.
 */
const MAP_PLACEMENTS: Record<CharacterId, MapPlacement> = {
  raul: {
    left: '26.5%',
    top: '44%',
    widthClass: 'w-[15.5%]',
    plaqueBg: 'bg-gradient-to-b from-[#FF3B5C] to-[#CC0F31]',
    plaqueBorder: 'border-[#FFD1DC]',
    plaqueShadow: 'shadow-[0_4px_0_#8C0820,0_8px_16px_rgba(20,51,91,0.35)]',
    icon: 'heart',
    zIndex: 22,
  },
  chiyan: {
    left: '49.2%',
    top: '40.5%',
    widthClass: 'w-[18.5%]',
    plaqueBg: 'bg-gradient-to-b from-[#1E96FF] to-[#085EC9]',
    plaqueBorder: 'border-[#BEE6FF]',
    plaqueShadow: 'shadow-[0_4px_0_#053B82,0_8px_16px_rgba(20,51,91,0.35)]',
    icon: 'star',
    zIndex: 23,
  },
  bubble: {
    left: '75.5%',
    top: '44.5%',
    widthClass: 'w-[16%]',
    plaqueBg: 'bg-gradient-to-b from-[#FF3B9A] to-[#CC0966]',
    plaqueBorder: 'border-[#FFC2E2]',
    plaqueShadow: 'shadow-[0_4px_0_#8C0446,0_8px_16px_rgba(20,51,91,0.35)]',
    icon: 'heart',
    zIndex: 22,
  },
  rollo: {
    left: '22.5%',
    top: '65.5%',
    widthClass: 'w-[16.5%]',
    plaqueBg: 'bg-gradient-to-b from-[#3BD135] to-[#198E20]',
    plaqueBorder: 'border-[#C6F8C1]',
    plaqueShadow: 'shadow-[0_4px_0_#105E14,0_8px_16px_rgba(20,51,91,0.35)]',
    icon: 'star',
    zIndex: 25,
  },
  chumbo: {
    left: '49.2%',
    top: '67.5%',
    widthClass: 'w-[17.5%]',
    plaqueBg: 'bg-gradient-to-b from-[#FFCA28] to-[#E68A00]',
    plaqueBorder: 'border-[#FFF0B3]',
    plaqueShadow: 'shadow-[0_4px_0_#9E5E00,0_8px_16px_rgba(20,51,91,0.35)]',
    icon: 'rainbow',
    zIndex: 26,
  },
  bumper: {
    left: '75%',
    top: '66.5%',
    widthClass: 'w-[16.5%]',
    plaqueBg: 'bg-gradient-to-b from-[#FF7B1C] to-[#D64B05]',
    plaqueBorder: 'border-[#FFD4B3]',
    plaqueShadow: 'shadow-[0_4px_0_#8F3002,0_8px_16px_rgba(20,51,91,0.35)]',
    icon: 'plus',
    zIndex: 25,
  },
};

function renderPlaqueIcon(kind: MapPlacement['icon']) {
  switch (kind) {
    case 'heart':
      return <Heart className="h-2.5 w-2.5 sm:h-3 sm:w-3 fill-[#FFE15A] text-[#FFE15A] shrink-0" />;
    case 'star':
      return <Star className="h-2.5 w-2.5 sm:h-3 sm:w-3 fill-[#FFE15A] text-[#FFE15A] shrink-0" />;
    case 'plus':
      return (
        <span className="inline-flex h-3 w-3 sm:h-3.5 sm:w-3.5 items-center justify-center rounded-sm bg-white text-[#D64B05] shrink-0">
          <Plus className="h-2.5 w-2.5 stroke-[3.5]" />
        </span>
      );
    case 'rainbow':
      return <Sparkles className="h-2.5 w-2.5 sm:h-3 sm:w-3 text-white shrink-0" />;
  }
}

interface MamioTownSceneProps {
  scrollProgress?: number;
  scrollChoreography?: boolean;
  heightClass?: string;
  showViewpointControls?: boolean;
  fullBleed?: boolean;
  videoSrc?: string;
}

/**
 * Interactive Mamio Friends Map built directly over public/assets/Explore BG Image.webp.
 * Positions all six strictly preserved original character PNGs on their exact island
 * spots with glossy color-coded plaques, floating Three.js bubbles, scroll pop-in physics,
 * and a clean docked friend inspector bar below.
 */
export const MamioTownScene: React.FC<MamioTownSceneProps> = ({
  heightClass = '',
  showViewpointControls = true,
}) => {
  const reducedMotion = useReducedMotion();
  const { addToCart } = useCart();
  const mapWrapRef = useRef<HTMLDivElement | null>(null);

  const [selectedCharacter, setSelectedCharacter] = useState<MamioCharacter>(
    MAMIO_CHARACTERS[1] // Chiyan at the central star plaza
  );

  const featuredProduct = getProductBySlug(selectedCharacter.featuredProductSlug);

  useEffect(() => {
    if (reducedMotion || !mapWrapRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.map-character-pin', {
        y: -44,
        scale: 0.65,
        opacity: 0,
        duration: 0.8,
        stagger: 0.09,
        ease: 'back.out(1.7)',
        scrollTrigger: {
          trigger: mapWrapRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, mapWrapRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <div ref={mapWrapRef} className={`w-full ${heightClass}`}>
      <div className="relative overflow-hidden rounded-[2.25rem] border-[4px] border-white bg-[#58C8FF] shadow-story-card">
        {/* INTERACTIVE PROPORTIONAL ISLAND MAP CANVAS */}
        <div className="relative w-full overflow-hidden select-none">
          {/* Official Mamio Island Map Background */}
          <img
            src={MAMIO_ASSETS.exploreMap}
            alt="Mamio Friends Map — Small Town, Big Hearts"
            className="w-full h-auto block object-cover"
          />

          {/* Transparent Three.js WebGL Floating Iridescent Soap Bubbles */}
          <WebGLBubbleOverlay accentColor="#FFFFFF" />

          {/* Six Protected Original Character Models Placed Properly on the Island Map */}
          {MAMIO_CHARACTERS.map((char, idx) => {
            const spot = MAP_PLACEMENTS[char.id];
            const isSelected = selectedCharacter.id === char.id;

            return (
              <button
                key={char.id}
                type="button"
                onClick={() => setSelectedCharacter(char)}
                aria-pressed={isSelected}
                aria-label={`${char.name} — ${char.title}`}
                style={{
                  left: spot.left,
                  top: spot.top,
                  zIndex: isSelected ? 35 : spot.zIndex,
                }}
                className={`map-character-pin group absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center focus:outline-none ${spot.widthClass}`}
              >
                {/* Luminous Selected Halo */}
                {isSelected && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -m-3 rounded-full bg-[#FFE15A]/45 blur-xl animate-pulse"
                  />
                )}

                {/* Protected Original Character PNG (Never Altered) */}
                <img
                  src={char.image}
                  alt={`${char.name} — ${char.title}`}
                  loading="lazy"
                  style={{ animationDelay: `${idx * 0.45}s` }}
                  className={`relative z-10 w-full h-auto object-contain transition-transform duration-300 ease-out drop-shadow-[0_12px_14px_rgba(14,34,68,0.42)] ${isSelected
                    ? 'scale-110 -translate-y-2'
                    : 'group-hover:scale-110 group-hover:-translate-y-2 animate-bob-gentle'
                    }`}
                />

                {/* Grounded Elliptical Contact Shadow on the Road / Plaza */}
                <span
                  aria-hidden="true"
                  className="-mt-1.5 sm:-mt-2.5 h-2 sm:h-3 w-[78%] rounded-full bg-[#0E2A4A]/35 blur-[3px]"
                />

                {/* Color-Coded Glossy Storybook Name Plaque Matching Reference Image */}
                <span
                  className={`relative z-20 -mt-1 inline-flex items-center justify-center gap-1 sm:gap-1.5 rounded-full border-2 px-2 sm:px-3.5 py-0.5 sm:py-1 font-display text-[9px] sm:text-xs md:text-sm font-bold tracking-wider text-white transition-all duration-300 whitespace-nowrap ${spot.plaqueBg} ${spot.plaqueBorder} ${spot.plaqueShadow} ${isSelected ? 'ring-2 sm:ring-4 ring-[#FFE15A] scale-105' : 'group-hover:scale-105'
                    }`}
                >
                  {renderPlaqueIcon(spot.icon)}
                  <span className="drop-shadow-[0_1px_0_rgba(0,0,0,0.35)]">{char.name}</span>
                  {renderPlaqueIcon(spot.icon)}
                </span>
              </button>
            );
          })}
        </div>

        {/* CLEAN DOCKED SUNNY INSPECTOR BAR BELOW THE MAP */}
        {showViewpointControls && (
          <div className="relative z-30 border-t-[3px] border-[#C6F0FF] bg-[#FFFDF8] px-5 py-5 sm:px-8 sm:py-6 text-[#14335B]">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedCharacter.id}
                initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                transition={{ duration: 0.25 }}
                className="flex flex-col lg:flex-row lg:items-center justify-between gap-5"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border-2 border-[#C6F0FF] bg-[#EDF9FF] p-2 shadow-sm">
                    <img
                      src={selectedCharacter.image}
                      alt={selectedCharacter.name}
                      className="h-12 w-auto object-contain"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#F20A75]">
                      <span>{selectedCharacter.name}</span>
                      <span className="text-[#087DEB]">• {selectedCharacter.title}</span>
                      <span className="hidden sm:inline text-[#1FA11A]">
                        • {selectedCharacter.worldName}
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-semibold text-[#36547A] max-w-2xl leading-relaxed">
                      {selectedCharacter.environmentSummary}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <Link
                    to={`/shop/${selectedCharacter.featuredProductSlug}`}
                    className="btn-story-gold py-2.5 px-6 text-xs"
                  >
                    View {selectedCharacter.name}’s Soap
                    <ChevronRight className="h-4 w-4" />
                  </Link>
                  {featuredProduct ? (
                    <button
                      type="button"
                      onClick={() => addToCart(featuredProduct, 1, true)}
                      className="btn-story-red py-2.5 px-5 text-xs"
                    >
                      <ShoppingBag className="h-3.5 w-3.5" />
                      Add Soap
                    </button>
                  ) : (
                    <Link to="/bath-time-fun" className="btn-story-blue py-2.5 px-5 text-xs">
                      <Compass className="h-3.5 w-3.5" />
                      Bath Time Fun
                    </Link>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
};
