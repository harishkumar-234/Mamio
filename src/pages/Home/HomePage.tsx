import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Droplet,
  Flower2,
  Leaf,
  Mail,
  MapPin,
  Phone,
  Send,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  Sun,
} from 'lucide-react';
import { CinematicOpening } from '../../components/cinematic/CinematicOpening';
import { MamioTownScene } from '../../three/scenes/MamioTownScene';
import { CharacterShowcaseSection } from '../../components/characters/CharacterShowcaseSection';
import { ProductCard } from '../../components/products/ProductCard';
import { PrismTiltCard } from '../../components/common/PrismTiltCard';
import { WoodSignHeading } from '../../components/common/WoodSignHeading';
import { MeadowDivider, StorybookSkyBackdrop } from '../../components/common/StorybookDecor';
import { MamioLogo } from '../../components/common/MamioLogo';
import { productsService } from '../../services/api';
import { MAMIO_CHARACTERS } from '../../data/characters/characters';
import { MAMIO_INGREDIENTS, MamioIngredient } from '../../data/ingredients/ingredients';
import {
  CONTACT_PLACEHOLDERS,
  MAMIO_DIFFERENCE_PILLARS,
  MAMIO_FAQS,
  OUR_STORY_CONTENT,
  SAMPLE_REVIEWS,
} from '../../data/content/siteContent';
import { useCart } from '../../context/CartContext/CartContext';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { usePageMeta } from '../../hooks/usePageMeta';

gsap.registerPlugin(ScrollTrigger);

function renderIngredientIcon(symbol: MamioIngredient['symbol']) {
  switch (symbol) {
    case 'droplet':
      return <Droplet className="h-5 w-5" />;
    case 'leaf':
      return <Leaf className="h-5 w-5" />;
    case 'sun':
      return <Sun className="h-5 w-5" />;
    case 'flower':
      return <Flower2 className="h-5 w-5" />;
    case 'shield':
      return <ShieldCheck className="h-5 w-5" />;
    default:
      return <Sparkles className="h-5 w-5" />;
  }
}

const INGREDIENT_MEDALLION_COLORS = [
  'from-[#38BDF8] to-[#087DEB]',
  'from-[#A78BFA] to-[#7C3AED]',
  'from-[#FFCA28] to-[#F59E0B]',
  'from-[#7DD3FC] to-[#0284C7]',
  'from-[#84CC16] to-[#4D7C0F]',
  'from-[#F472B6] to-[#DB2777]',
  'from-[#4ADE80] to-[#16A34A]',
  'from-[#34D399] to-[#059669]',
  'from-[#FBBF24] to-[#D97706]',
  'from-[#FB923C] to-[#EA580C]',
];

/**
 * MAMIO Homepage — Sunlit Storybook Wonderland Edition
 * Matches the uploaded reference artboard across every chapter with
 * realistic GSAP ScrollTrigger animations, parallax clouds & meadows,
 * 3D swinging wood signboards, and magnetic tilt cards.
 */
export const HomePage: React.FC = () => {
  usePageMeta(
    'Little Bubbles, Big Smiles!',
    'Discover MAMIO — a sunlit magical world of kids’ soaps, the six original characters of Mamio Town, transparent ingredients, and a joyful family shopping experience.'
  );

  const reducedMotion = useReducedMotion();
  const { addToCart } = useCart();

  const townSectionRef = useRef<HTMLDivElement | null>(null);
  const ingredientSectionRef = useRef<HTMLElement | null>(null);
  const soapSectionRef = useRef<HTMLElement | null>(null);
  const storySectionRef = useRef<HTMLElement | null>(null);

  const [townScrollProgress, setTownScrollProgress] = useState(0);
  const [isDesktopScroll, setIsDesktopScroll] = useState(false);
  const [activeIngredientIdx, setActiveIngredientIdx] = useState(2); // Shea Butter
  const [reviewIdx, setReviewIdx] = useState(0);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMsg, setContactMsg] = useState('');
  const [contactSent, setContactSent] = useState(false);

  const allFeatured = productsService.getFeatured();
  const flagshipBox = allFeatured.find((p) => p.category === 'Gift Sets') || allFeatured[0];
  const showcaseBars = allFeatured.filter((p) => p.id !== flagshipBox.id).slice(0, 4);
  const activeIngredient = MAMIO_INGREDIENTS[activeIngredientIdx];
  const activeReview = SAMPLE_REVIEWS[reviewIdx];

  useEffect(() => {
    if (reducedMotion) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      setIsDesktopScroll(true);
      if (!townSectionRef.current) return;

      const portalFrame = townSectionRef.current.querySelector('.town-portal-frame');
      const expandTween = portalFrame
        ? gsap.fromTo(
          portalFrame,
          { scale: 0.91, y: 48, rotateX: 5 },
          {
            scale: 1,
            y: 0,
            rotateX: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: townSectionRef.current,
              start: 'top 90%',
              end: 'top 18%',
              scrub: 0.7,
            },
          }
        )
        : null;

      const landmarkTrigger = ScrollTrigger.create({
        trigger: townSectionRef.current,
        start: 'top 65%',
        end: 'bottom 25%',
        scrub: true,
        onUpdate: (self) => setTownScrollProgress(self.progress),
      });

      return () => {
        expandTween?.scrollTrigger?.kill();
        expandTween?.kill();
        landmarkTrigger.kill();
      };
    });

    mm.add('(max-width: 1023px)', () => {
      setIsDesktopScroll(false);
    });

    const ctx = gsap.context(() => {
      // Staggered bounce-in for ingredient medallions + Apple-style 3D scrubbed soap rotation
      if (ingredientSectionRef.current) {
        gsap.from('.ingredient-medallion', {
          scale: 0.68,
          y: 38,
          rotate: -8,
          opacity: 0,
          duration: 0.7,
          stagger: 0.055,
          ease: 'back.out(1.7)',
          scrollTrigger: {
            trigger: ingredientSectionRef.current,
            start: 'top 78%',
            once: true,
          },
        });

        gsap.fromTo(
          '.mamio-soap-bar-stage',
          { y: 52, rotateY: -18, rotateX: 9, scale: 0.92, transformPerspective: 1100 },
          {
            y: -40,
            rotateY: 16,
            rotateX: -7,
            scale: 1.04,
            ease: 'none',
            scrollTrigger: {
              trigger: ingredientSectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.75,
            },
          }
        );

        gsap.fromTo(
          '.mamio-soap-bar-inner',
          { rotate: -6, y: 18 },
          {
            rotate: 6,
            y: -18,
            ease: 'none',
            scrollTrigger: {
              trigger: ingredientSectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
            },
          }
        );
      }

      // Clip-path flagship reveal + alternating-column asymmetric soap depth parallax
      if (soapSectionRef.current) {
        gsap.fromTo(
          '.flagship-clip-reveal',
          { clipPath: 'inset(10% 5% 10% 5% round 2.5rem)', scale: 0.93, opacity: 0.45 },
          {
            clipPath: 'inset(0% 0% 0% 0% round 2.5rem)',
            scale: 1,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '.flagship-clip-reveal',
              start: 'top 92%',
              end: 'top 42%',
              scrub: 0.7,
            },
          }
        );

        gsap.utils.toArray<HTMLElement>('.soap-col-parallax').forEach((card, idx) => {
          const isOdd = idx % 2 === 0;
          gsap.fromTo(
            card,
            { y: isOdd ? 55 : 95, rotateX: 10, opacity: 0.25, transformPerspective: 1000 },
            {
              y: isOdd ? -18 : 14,
              rotateX: 0,
              opacity: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: card,
                start: 'top 96%',
                end: 'bottom 20%',
                scrub: 0.75,
              },
            }
          );
        });
      }

      // Opposing scrubbed glide-together for Our Story & Bath Time Fun!
      if (storySectionRef.current) {
        gsap.fromTo(
          '.story-slide-left',
          { x: -68, rotate: -2.5, opacity: 0.25 },
          {
            x: 0,
            rotate: 0,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: storySectionRef.current,
              start: 'top 90%',
              end: 'top 36%',
              scrub: 0.75,
            },
          }
        );
        gsap.fromTo(
          '.story-slide-right',
          { x: 68, rotate: 2.5, opacity: 0.25 },
          {
            x: 0,
            rotate: 0,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: storySectionRef.current,
              start: 'top 90%',
              end: 'top 36%',
              scrub: 0.75,
            },
          }
        );

        gsap.from('.story-friend-parade', {
          y: 40,
          scale: 0.78,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: 'back.out(1.7)',
          scrollTrigger: {
            trigger: '.story-slide-right',
            start: 'top 76%',
            once: true,
          },
        });
      }

      // Continuous 3D unfold for trust, reviews, FAQs & Get in Touch
      gsap.utils.toArray<HTMLElement>('.story-pop-reveal').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 54, scale: 0.94, rotateX: 6, opacity: 0.3, transformPerspective: 1100 },
          {
            y: 0,
            scale: 1,
            rotateX: 0,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top 94%',
              end: 'top 48%',
              scrub: 0.65,
            },
          }
        );
      });

      // Staggered cheerful wave on the 6 smiling friends in Get in Touch
      gsap.from('.contact-friend-wave', {
        y: 36,
        scale: 0.8,
        opacity: 0,
        duration: 0.7,
        stagger: 0.075,
        ease: 'back.out(1.8)',
        scrollTrigger: {
          trigger: '.contact-friends-grid',
          start: 'top 86%',
          once: true,
        },
      });
    });

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, [reducedMotion]);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !contactEmail.trim() || !contactMsg.trim()) return;
    setContactSent(true);
    setContactName('');
    setContactEmail('');
    setContactMsg('');
  };

  return (
    <div className="bg-[#EDF9FF] text-[#14335B]">
      {/* SECTION 1 — FULL-SCREEN SILENT SCENE-4 VIDEO WITH SCROLL PARALLAX */}
      <CinematicOpening />

      {/* SECTION 2 — EXPLORE MAMIO TOWN (SUNLIT STORYBOOK DIORAMA)
      <section
        id="explore-town"
        className="relative overflow-hidden surface-storybook-sky pt-16 pb-20 lg:pt-24 lg:pb-24"
      >
        <StorybookSkyBackdrop showRainbow />

        <div ref={townSectionRef} className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6">
          <div className="mb-10">
            <WoodSignHeading
              title="Explore Mamio Town"
              subtitle="Hover & tap any of our six friends to explore their sunny world!"
              showHearts
            />
          </div>

          <div
            className="town-portal-frame will-change-transform"
            style={{ perspective: '1200px' }}
          >
            <MamioTownScene
              scrollProgress={townScrollProgress}
              scrollChoreography={isDesktopScroll}
              showViewpointControls
            />
          </div>
        </div>
      </section> */}

      {/* SECTION 3 — OUR SOAP COLLECTION (6-COLUMN PASTEL ARCH CARDS + FEATURE STAGE) */}
      <CharacterShowcaseSection />

      {/* SECTION 4 — NATURAL GOODNESS IN EVERY BAR (INGREDIENT GARDEN) */}
      <section
        ref={ingredientSectionRef}
        id="ingredient-garden"
        className="relative overflow-hidden surface-storybook-clouds py-20 lg:py-28"
      >
        <StorybookSkyBackdrop />

        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Left: Wood Signboard + 10 Circular Botanical Medallions */}
            <div className="lg:col-span-7 space-y-7">
              <WoodSignHeading
                title="Natural Goodness in Every Bar"
                subtitle="Transparently listing all 10 known ingredients in our kids’ soap formula."
                align="left"
              />

              {/* Circular Botanical Medallions (inspired by reference artboard) */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 sm:gap-4 pt-2">
                {MAMIO_INGREDIENTS.map((ing, idx) => {
                  const isActive = idx === activeIngredientIdx;
                  return (
                    <button
                      key={ing.id}
                      type="button"
                      onMouseEnter={() => setActiveIngredientIdx(idx)}
                      onClick={() => setActiveIngredientIdx(idx)}
                      aria-pressed={isActive}
                      className={`ingredient-medallion group flex flex-col items-center rounded-3xl border-2 p-3 text-center transition-all duration-300 ${isActive
                        ? 'border-[#F20A75] bg-white shadow-story-card -translate-y-1.5 scale-[1.03]'
                        : 'border-white bg-white/80 hover:bg-white hover:-translate-y-1 shadow-sm'
                        }`}
                    >
                      <span
                        className={`flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br ${INGREDIENT_MEDALLION_COLORS[idx % INGREDIENT_MEDALLION_COLORS.length]
                          } text-white shadow-md transition-transform group-hover:scale-110`}
                      >
                        {renderIngredientIcon(ing.symbol)}
                      </span>
                      <span className="mt-2.5 text-xs font-extrabold leading-tight text-[#14335B]">
                        {ing.name}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Active Ingredient Transparent Detail Bubble */}
              <div className="story-card rounded-3xl p-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeIngredient.id}
                    initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.25 }}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-display text-2xl font-bold text-[#14335B]">
                        {activeIngredient.name}
                      </h3>
                      <span className="rounded-full bg-[#DCF6FF] px-3 py-1 text-[11px] font-extrabold text-[#087DEB]">
                        {activeIngredient.category}
                      </span>
                    </div>
                    <p className="mt-2 text-sm font-bold text-[#0A4DA2]">{activeIngredient.role}</p>
                    <p className="mt-1.5 text-sm font-medium leading-relaxed text-[#36547A]">
                      {activeIngredient.story}
                    </p>
                    <p className="mt-2 text-xs italic text-[#64748B]">
                      {activeIngredient.originNote}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Right: Scroll-Scrubbed Floating Creamy Mamio Soap Bar Showcase */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <PrismTiltCard className="w-full max-w-md rounded-[2.75rem]" maxTilt={7}>
                <div className="mamio-soap-bar-stage relative flex flex-col items-center justify-center rounded-[2.75rem] border-[4px] border-white bg-gradient-to-br from-[#FFFDF5] via-[#E8F8FF] to-[#E6FDE8] p-10 shadow-story-card overflow-hidden">
                  {/* Creamy Milk Splash Halo */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-6 rounded-full bg-white/80 blur-2xl"
                  />
                  {/* Sculpted Warm Cream Soap Bar Visual Featuring Protected Original Mamio Logo */}
                  <div className="mamio-soap-bar-inner relative z-10 flex h-56 w-72 flex-col items-center justify-center rounded-[2.2rem] bg-gradient-to-br from-[#FFF8E1] via-[#FDECC4] to-[#F3D290] border-[4px] border-[#FFFDF5] shadow-[0_14px_0_#DFB569,0_26px_40px_rgba(140,88,20,0.25)] px-6 will-change-transform">
                    <MamioLogo size="md" priority />
                    <span className="mt-2 text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#8A5416]">
                      Gentle Kids’ Bar • Sample
                    </span>
                  </div>

                  {/* Botanical Highlights Below Bar */}
                  <div className="relative z-10 mt-8 flex flex-wrap justify-center gap-2">
                    {['Shea Butter', 'Coconut Oil', 'Aloe Vera', 'Cucumber', 'Vitamin E'].map(
                      (tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white bg-white/90 px-3 py-1 text-xs font-extrabold text-[#1D9A24] shadow-sm"
                        >
                          {tag}
                        </span>
                      )
                    )}
                  </div>
                </div>
              </PrismTiltCard>

              <Link to="/shop" className="mt-7 btn-story-green">
                Shop Kids’ Soaps
                <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5 — DISCOVER OUR SOAPS (BOUTIQUE SHOWCASE) */}
      <section
        ref={soapSectionRef}
        id="discover-soaps"
        className="relative overflow-hidden surface-storybook-warm py-20 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <div className="mb-12">
            <WoodSignHeading
              title="Discover Our Soaps"
              subtitle="Sample kids’ soap showcase ready for joyful bath-time routines!"
              showHearts
            />
          </div>

          {/* Flagship 6-Friend Box Banner */}
          {flagshipBox && (
            <div className="flagship-clip-reveal mb-12 rounded-[2.5rem] border-[4px] border-white bg-gradient-to-r from-[#E6F7FF] via-white to-[#FFF4D6] p-7 sm:p-10 shadow-story-card will-change-transform">
              <div className="grid items-center gap-8 lg:grid-cols-12">
                <div className="lg:col-span-5 flex flex-col items-center justify-center rounded-3xl bg-gradient-to-br from-[#BEE6FF] via-[#F4FCFF] to-[#FFE4F1] p-8 border-2 border-white">
                  <MamioLogo size="lg" glow />
                  <div className="mt-4 flex items-end justify-center gap-2">
                    {MAMIO_CHARACTERS.map((c) => (
                      <img
                        key={c.id}
                        src={c.image}
                        alt={c.name}
                        className="h-12 sm:h-14 w-auto object-contain drop-shadow"
                      />
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-7 space-y-4 text-center lg:text-left">
                  <span className="inline-block rounded-full bg-[#FFE15A] px-4 py-1 text-xs font-extrabold text-[#5B2B04]">
                    Complete 6-Bar Keepsake Box • Sample Product
                  </span>
                  <h3 className="font-display text-3xl sm:text-5xl font-bold text-[#14335B]">
                    {flagshipBox.name}
                  </h3>
                  <p className="text-sm sm:text-base font-semibold leading-relaxed text-[#36547A]">
                    {flagshipBox.fullDescription}
                  </p>
                  <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
                    <span className="font-display text-4xl font-bold text-[#F20A75]">
                      ₹{flagshipBox.price}
                    </span>
                    <span className="text-xs font-extrabold uppercase tracking-wider text-[#087DEB]">
                      Sample Placeholder Price • {flagshipBox.netWeight}
                    </span>
                  </div>
                  <div className="flex flex-wrap justify-center lg:justify-start gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => addToCart(flagshipBox, 1, true)}
                      className="btn-story-gold"
                    >
                      <ShoppingBag className="h-4 w-4" />
                      Add 6-Friend Box
                      <ChevronRight className="h-4 w-4" />
                    </button>
                    <Link to="/shop" className="btn-story-blue">
                      Explore Full Shop
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 4-Column Pastel-Arch Soap Cards with Asymmetric Column Depth Parallax */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {showcaseBars.map((product, idx) => (
              <div key={product.id} className="soap-col-parallax will-change-transform">
                <ProductCard product={product} index={idx} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6 — OUR STORY ("A LITTLE DREAM, A BIG SMILE!") & THE MAMIO DIFFERENCE */}
      <section
        ref={storySectionRef}
        id="our-story"
        className="relative overflow-hidden surface-storybook-sky pt-20 lg:pt-28"
      >
        <StorybookSkyBackdrop showRainbow />

        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 pb-16 space-y-16">
          {/* Split Storybook Spread (inspired by "Our Story" + "Bath Time Fun!") */}
          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* Left Warm Cream Storybook Parchment Card */}
            <div className="story-slide-left lg:col-span-6 rounded-[2.5rem] border-[4px] border-white bg-[#FFFDF4] p-8 sm:p-11 shadow-story-card space-y-5">
              <WoodSignHeading title="Our Story" align="left" />
              <h3 className="font-display text-3xl sm:text-4xl font-bold text-[#14335B]">
                A Little Dream, A Big Smile!
              </h3>
              <p className="text-sm sm:text-base font-semibold leading-relaxed text-[#36547A]">
                {OUR_STORY_CONTENT.introduction}
              </p>
              <p className="text-sm sm:text-base font-semibold leading-relaxed text-[#36547A]">
                {OUR_STORY_CONTENT.mission}
              </p>
              <div className="pt-2">
                <Link to="/our-story" className="btn-story-blue">
                  Know More <ChevronRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Right Bath Time Fun! Joyful Character Stage */}
            <div className="story-slide-right lg:col-span-6 rounded-[2.5rem] border-[4px] border-white bg-gradient-to-b from-[#A3E4FF] via-[#DCF6FF] to-white p-8 sm:p-10 shadow-story-card text-center relative overflow-hidden">
              <h3 className="font-display text-3xl sm:text-4xl font-bold text-[#0A4DA2] drop-shadow-sm">
                Bath Time Fun!
              </h3>
              <p className="mt-1 text-sm sm:text-base font-bold text-[#14335B]">
                Let’s make bath time an exciting adventure with all six friends!
              </p>

              <div className="my-7 flex justify-center">
                <MamioLogo size="md" glow />
              </div>

              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 items-end">
                {MAMIO_CHARACTERS.map((char) => (
                  <Link
                    key={char.id}
                    to="/bath-time-fun"
                    className="story-friend-parade group flex flex-col items-center"
                  >
                    <img
                      src={char.image}
                      alt={char.name}
                      className="h-16 sm:h-20 w-auto object-contain drop-shadow-md transition-transform duration-300 group-hover:-translate-y-2 group-hover:scale-110"
                    />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* THE MAMIO DIFFERENCE — Parent Trust Cards */}
          <div id="mamio-difference" className="story-pop-reveal space-y-8">
            <WoodSignHeading
              title="The Mamio Difference"
              subtitle="Clear facts, transparent ingredients, and helpful bath care for parents."
            />

            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {MAMIO_DIFFERENCE_PILLARS.map((pillar) => (
                <div
                  key={pillar.title}
                  className="story-card rounded-3xl p-6 flex flex-col justify-between space-y-4"
                >
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DCF6FF] px-3 py-1 text-[11px] font-extrabold text-[#087DEB]">
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#1FA11A]" />
                      {pillar.tag}
                    </span>
                    <h3 className="mt-3 font-display text-xl font-bold text-[#14335B]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm font-semibold leading-relaxed text-[#36547A]">
                      {pillar.description}
                    </p>
                  </div>
                  {pillar.placeholderNote && (
                    <p className="rounded-xl bg-[#FFF6D6] px-3 py-2 text-[11px] font-bold text-[#8A5416]">
                      {pillar.placeholderNote}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        <MeadowDivider />
      </section>

      {/* SECTION 7 — HAPPY PARENTS, HAPPY KIDS! + FAQS + GET IN TOUCH */}
      <section
        id="shop-and-connect"
        className="relative overflow-hidden surface-storybook-sky pt-20 pb-16 lg:pt-28"
      >
        <StorybookSkyBackdrop showRainbow />

        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 space-y-20">
          {/* HAPPY PARENTS, HAPPY KIDS! Carousel (inspired by bottom-left reference panel) */}
          <div className="story-pop-reveal">
            <WoodSignHeading
              title="Happy Parents, Happy Kids!"
              subtitle="Sample family reviews (clearly marked placeholder content)"
            />

            <div className="mt-10 mx-auto max-w-3xl flex items-center gap-3 sm:gap-5">
              <button
                type="button"
                onClick={() =>
                  setReviewIdx((i) => (i - 1 + SAMPLE_REVIEWS.length) % SAMPLE_REVIEWS.length)
                }
                aria-label="Previous sample review"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-b from-[#3CB5FF] to-[#087DEB] text-white shadow-btn-blue hover:brightness-105"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <div className="flex-1 story-card rounded-[2.25rem] p-7 sm:p-10 text-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeReview.id}
                    initial={reducedMotion ? { opacity: 1 } : { opacity: 0, x: 18 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={reducedMotion ? { opacity: 0 } : { opacity: 0, x: -18 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-4"
                  >
                    <p className="font-display text-xl sm:text-2xl font-bold leading-snug text-[#14335B]">
                      “{activeReview.quote}”
                    </p>
                    <p className="text-sm font-extrabold text-[#F20A75]">
                      — {activeReview.parentName} ({activeReview.location})
                    </p>
                    <div className="flex justify-center gap-1">
                      {Array.from({ length: activeReview.rating }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="h-5 w-5 fill-[#FFD12E] text-[#F59E0B]"
                        />
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>

                <div className="mt-5 flex justify-center gap-2">
                  {SAMPLE_REVIEWS.map((r, idx) => (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => setReviewIdx(idx)}
                      aria-label={`View sample review ${idx + 1}`}
                      className={`h-2.5 rounded-full transition-all ${idx === reviewIdx ? 'w-7 bg-[#087DEB]' : 'w-2.5 bg-[#B8E6FF]'
                        }`}
                    />
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setReviewIdx((i) => (i + 1) % SAMPLE_REVIEWS.length)}
                aria-label="Next sample review"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-b from-[#3CB5FF] to-[#087DEB] text-white shadow-btn-blue hover:brightness-105"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Helpful Parent FAQs */}
          <div className="story-pop-reveal mx-auto max-w-4xl">
            <h3 className="text-center font-display text-3xl sm:text-4xl font-bold text-[#14335B] mb-6">
              Quick Parent FAQs
            </h3>
            <div className="space-y-3">
              {MAMIO_FAQS.map((faq, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div
                    key={faq.question}
                    className="story-card rounded-2xl overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left font-extrabold text-[#14335B] hover:bg-[#EDF9FF]/60 transition-colors"
                    >
                      <span className="text-sm sm:text-base">{faq.question}</span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#087DEB] transition-transform ${isOpen ? 'rotate-180' : ''
                          }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="px-6 pb-5 text-sm font-semibold leading-relaxed text-[#36547A]">
                        {faq.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* GET IN TOUCH (inspired by bottom-right reference panel) */}
          <div className="story-pop-reveal">
            <WoodSignHeading
              title="Get in Touch"
              subtitle="We’d love to hear from you!"
            />

            <div className="mt-10 grid items-center gap-8 lg:grid-cols-12">
              {/* Left White Contact Placeholder Card */}
              <div className="lg:col-span-4 story-card rounded-3xl p-7 space-y-5">
                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FFE4EC] text-[#F20A75]">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-display text-base font-bold text-[#14335B]">Our Address</p>
                    <p className="text-xs font-semibold text-[#36547A]">
                      {CONTACT_PLACEHOLDERS.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#DCF6FF] text-[#087DEB]">
                    <Phone className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-display text-base font-bold text-[#14335B]">Phone</p>
                    <p className="text-xs font-semibold text-[#36547A]">
                      {CONTACT_PLACEHOLDERS.phone}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FFF4CC] text-[#D97706]">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-display text-base font-bold text-[#14335B]">Email</p>
                    <p className="text-xs font-semibold text-[#36547A]">
                      {CONTACT_PLACEHOLDERS.email}
                    </p>
                  </div>
                </div>
              </div>

              {/* Center Six Friends Smiling Together */}
              <div className="lg:col-span-4 flex flex-col items-center text-center space-y-4">
                <MamioLogo size="md" />
                <div className="contact-friends-grid grid grid-cols-3 gap-2 items-end">
                  {MAMIO_CHARACTERS.map((char) => (
                    <img
                      key={char.id}
                      src={char.image}
                      alt={char.name}
                      className="contact-friend-wave h-20 w-auto object-contain drop-shadow-md"
                    />
                  ))}
                </div>
              </div>

              {/* Right Friendly Inquiry Form Card */}
              <div className="lg:col-span-4 story-card rounded-3xl p-7">
                {contactSent ? (
                  <div className="py-8 text-center space-y-3">
                    <CheckCircle2 className="mx-auto h-10 w-10 text-[#1FA11A]" />
                    <h4 className="font-display text-2xl font-bold text-[#14335B]">
                      Message Sent (Demo)!
                    </h4>
                    <p className="text-xs font-semibold text-[#36547A]">
                      Thank you for writing to Mamio Town.
                    </p>
                    <button
                      type="button"
                      onClick={() => setContactSent(false)}
                      className="btn-story-blue py-2 px-5 text-xs"
                    >
                      Send Another
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="space-y-3.5">
                    <input
                      aria-label="Your Name"
                      type="text"
                      required
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="Your Name"
                      className="w-full rounded-2xl border-2 border-[#C6F0FF] bg-[#F5FCFF] px-4 py-2.5 text-sm font-semibold text-[#14335B] placeholder:text-[#64748B] focus:border-[#087DEB] focus:outline-none"
                    />
                    <input
                      aria-label="Your Email"
                      type="email"
                      required
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="Your Email"
                      className="w-full rounded-2xl border-2 border-[#C6F0FF] bg-[#F5FCFF] px-4 py-2.5 text-sm font-semibold text-[#14335B] placeholder:text-[#64748B] focus:border-[#087DEB] focus:outline-none"
                    />
                    <textarea
                      aria-label="Your Message"
                      rows={3}
                      required
                      value={contactMsg}
                      onChange={(e) => setContactMsg(e.target.value)}
                      placeholder="Your Message"
                      className="w-full rounded-2xl border-2 border-[#C6F0FF] bg-[#F5FCFF] px-4 py-2.5 text-sm font-semibold text-[#14335B] placeholder:text-[#64748B] focus:border-[#087DEB] focus:outline-none resize-none"
                    />
                    <button type="submit" className="btn-story-red w-full">
                      <Send className="h-4 w-4" />
                      Send Message
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
