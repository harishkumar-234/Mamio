import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { MamioLogo } from '../common/MamioLogo';
import { CONTACT_PLACEHOLDERS } from '../../data/content/siteContent';
import { MAMIO_CHARACTERS } from '../../data/characters/characters';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

/**
 * Iconic Deep Ocean Wave Footer with continuous scroll-scrubbed flowing wave crests.
 */
export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const footerRef = useRef<HTMLElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !footerRef.current) return;
    const ctx = gsap.context(() => {
      gsap.to('.footer-wave-back', {
        xPercent: -4.5,
        ease: 'none',
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top bottom',
          end: 'bottom bottom',
          scrub: true,
        },
      });
      gsap.to('.footer-wave-front', {
        xPercent: 4.5,
        ease: 'none',
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top bottom',
          end: 'bottom bottom',
          scrub: true,
        },
      });
    }, footerRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer ref={footerRef} className="relative bg-transparent text-white overflow-x-clip">
      {/* Flowing Scroll-Scrubbed Ocean Wave Top Edge */}
      <div aria-hidden="true" className="w-full overflow-hidden leading-none bg-transparent -mb-px">
        <svg
          viewBox="0 0 1440 84"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="w-[110%] -ml-[5%] h-12 sm:h-16 block"
        >
          <path
            className="footer-wave-back"
            d="M0,38 C160,86 340,0 560,36 C780,72 960,8 1180,44 C1300,64 1390,38 1440,26 L1440,84 L0,84 Z"
            fill="#0B5CC4"
          />
          <path
            className="footer-wave-front"
            d="M0,54 C200,14 420,82 680,46 C940,10 1160,76 1440,44 L1440,84 L0,84 Z"
            fill="#084396"
          />
        </svg>
      </div>

      <div className="surface-ocean-wave">
        <div className="mx-auto max-w-7xl px-6 py-14 lg:py-16">
          <div className="grid gap-12 lg:grid-cols-12 items-start">
            {/* Brand & Tagline */}
            <div className="lg:col-span-4 space-y-4">
              <Link to="/" className="inline-block">
                <MamioLogo size="md" glow />
              </Link>
              <p className="font-display text-xl font-bold text-[#FFE15A]">
                Small Bath. Big Happiness.
              </p>
              <p className="text-sm font-medium leading-relaxed text-[#D8F2FF]/90 max-w-sm">
                Joyful kids’ soaps crafted with transparent ingredients and guided by the six original friends of Mamio Town.
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {MAMIO_CHARACTERS.map((char) => (
                  <Link
                    key={char.id}
                    to={`/shop/${char.featuredProductSlug}`}
                    className="rounded-full bg-white/15 px-3 py-1 text-[11px] font-extrabold tracking-wider text-white hover:bg-[#FFE15A] hover:text-[#5B2B04] transition-colors"
                  >
                    {char.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-2 space-y-3">
              <h3 className="font-display text-lg font-bold text-[#FFE15A]">Explore</h3>
              <ul className="space-y-2.5 text-sm font-semibold text-[#E6F7FF]">
                <li><Link to="/" className="hover:text-[#FFE15A] transition-colors">Home</Link></li>
                <li><Link to="/our-story" className="hover:text-[#FFE15A] transition-colors">Our Story</Link></li>
                <li><Link to="/bath-time-fun" className="hover:text-[#FFE15A] transition-colors">Bath Time Fun</Link></li>
              </ul>
            </div>

            <div className="lg:col-span-2 space-y-3">
              <h3 className="font-display text-lg font-bold text-[#FFE15A]">Shop</h3>
              <ul className="space-y-2.5 text-sm font-semibold text-[#E6F7FF]">
                <li><Link to="/shop" className="hover:text-[#FFE15A] transition-colors">All Kids’ Soaps</Link></li>
                <li><Link to="/cart" className="hover:text-[#FFE15A] transition-colors">Shopping Bag</Link></li>
                <li><Link to="/checkout" className="hover:text-[#FFE15A] transition-colors">Checkout Demo</Link></li>
                <li><Link to="/account" className="hover:text-[#FFE15A] transition-colors">Account Demo</Link></li>
                <li><Link to="/contact" className="hover:text-[#FFE15A] transition-colors">Contact Us</Link></li>
              </ul>
            </div>

            {/* Newsletter & Contact */}
            <div className="lg:col-span-4 space-y-4">
              <h3 className="font-display text-lg font-bold text-[#FFE15A]">
                Join the Mamio Club
              </h3>
              <p className="text-sm text-[#D8F2FF]/90">
                Get happy bath-time stories and early news on upcoming kids’ soaps.
              </p>
              {subscribed ? (
                <div className="flex items-center gap-2 rounded-2xl bg-white/15 px-4 py-3 text-sm font-bold text-[#FFE15A]">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>Thank you! Demo subscription saved locally.</span>
                </div>
              ) : (
                <form
                  onSubmit={handleSubscribe}
                  className="flex items-center gap-2 rounded-full bg-white p-1.5 shadow-md"
                >
                  <label htmlFor="footer-newsletter" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="footer-newsletter"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full bg-transparent px-4 text-sm font-semibold text-[#14335B] placeholder:text-[#64748B] focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe to newsletter"
                    className="inline-flex items-center gap-1 rounded-full bg-gradient-to-b from-[#FFE15A] to-[#F59E0B] px-4 py-2 text-xs font-extrabold text-[#5B2B04] shrink-0"
                  >
                    Join <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </form>
              )}

              <div className="space-y-1.5 pt-2 text-xs font-semibold text-[#D8F2FF]/85">
                <p className="flex items-center gap-2">
                  <Mail className="h-3.5 w-3.5 text-[#FFE15A]" /> {CONTACT_PLACEHOLDERS.email}
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5 text-[#FFE15A]" /> {CONTACT_PLACEHOLDERS.phone}
                </p>
                <p className="flex items-start gap-2">
                  <MapPin className="h-3.5 w-3.5 text-[#FFE15A] shrink-0 mt-0.5" /> {CONTACT_PLACEHOLDERS.address}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/20 pt-6 text-xs font-semibold text-[#D8F2FF]/80">
            <p>© {new Date().getFullYear()} Mamio Soaps. Original logo & six character artworks preserved.</p>
            <p>Silent Visual Experience • Frontend Storefront Demonstration</p>
          </div>
        </div>
      </div>
    </footer>
  );
};
