import React, { useRef, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, Check, CheckCircle2, Minus, Plus, ShoppingBag, Sparkles } from 'lucide-react';
import { productsService } from '../../services/api';
import { getCharacterBySlug } from '../../data/characters/characters';
import { MAMIO_ASSETS } from '../../data/assets';
import { useCart } from '../../context/CartContext/CartContext';
import { ProductCard } from '../../components/products/ProductCard';
import { MeadowDivider, StorybookSkyBackdrop } from '../../components/common/StorybookDecor';
import { useStoryScrollEffects } from '../../hooks/useStoryScrollEffects';
import { usePageMeta } from '../../hooks/usePageMeta';

export const ProductDetailsPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const product = slug ? productsService.getBySlug(slug) : undefined;
  const { addToCart } = useCart();
  const pageRef = useRef<HTMLDivElement | null>(null);
  useStoryScrollEffects(pageRef, [slug]);

  const [quantity, setQuantity] = useState(1);
  const [activeSlide, setActiveSlide] = useState(0);
  const [addedFeedback, setAddedFeedback] = useState(false);

  usePageMeta(product ? product.name : 'Product Details', product?.shortDescription);

  if (!product) {
    return <Navigate to="/shop" replace />;
  }

  const character = getCharacterBySlug(product.characterId);
  const relatedProducts = productsService
    .getAll()
    .filter((p) => p.id !== product.id)
    .slice(0, 3);

  const gallerySlides = [
    {
      label: 'Friend Artwork',
      src: product.characterImage || MAMIO_ASSETS.logo,
      caption: character
        ? `${character.name} — ${character.title} (Protected Original Artwork)`
        : 'Official MAMIO Logo Presentation',
    },
    {
      label: 'Brand Emblem',
      src: MAMIO_ASSETS.logo,
      caption: 'Original MAMIO Logo Presentation',
    },
  ];

  const handleAdd = () => {
    addToCart(product, quantity, true);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1800);
  };

  return (
    <div ref={pageRef} className="min-h-screen relative overflow-hidden surface-storybook-sky pt-28 pb-24 lg:pb-0">
      <StorybookSkyBackdrop showRainbow />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 pb-16">
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 rounded-full border-2 border-white bg-white/90 px-4 py-2 text-xs font-extrabold text-[#0A4DA2] shadow-sm hover:bg-[#FFE15A] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Soap Shop
        </Link>

        <div className="mt-8 story-card rounded-[2.5rem] p-6 sm:p-10 lg:p-12">
          <div className="grid gap-10 lg:grid-cols-12 items-start">
            {/* Gallery */}
            <div className="lg:col-span-5 space-y-4">
              <div
                className={`relative flex h-80 sm:h-[420px] flex-col items-center justify-center rounded-[2rem] border-[3px] border-white bg-gradient-to-br ${product.accentGradient} p-8 shadow-md`}
              >
                {product.badge && (
                  <span className="absolute left-5 top-5 rounded-full bg-[#FFE15A] px-3.5 py-1 text-[11px] font-extrabold text-[#5B2B04] shadow-sm">
                    {product.badge}
                  </span>
                )}
                <img
                  src={gallerySlides[activeSlide].src}
                  alt={product.name}
                  className="max-h-64 sm:max-h-72 w-auto object-contain drop-shadow-[0_18px_22px_rgba(20,51,91,0.22)]"
                />
                <p className="mt-4 text-xs font-bold text-[#36547A] text-center">
                  {gallerySlides[activeSlide].caption}
                </p>
              </div>

              <div className="flex gap-3">
                {gallerySlides.map((slide, idx) => (
                  <button
                    key={slide.label}
                    type="button"
                    onClick={() => setActiveSlide(idx)}
                    className={`flex items-center gap-2.5 rounded-2xl border-2 px-3.5 py-2 transition-all ${
                      activeSlide === idx
                        ? 'border-[#087DEB] bg-[#EDF9FF]'
                        : 'border-[#E6F4FF] bg-white hover:border-[#5ECBFF]'
                    }`}
                  >
                    <img src={slide.src} alt={slide.label} className="h-10 w-10 object-contain" />
                    <span className="text-xs font-extrabold text-[#14335B]">{slide.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Product Details */}
            <div className="lg:col-span-7 space-y-5">
              <div>
                <span className="inline-block rounded-full bg-[#DCF6FF] px-3.5 py-1 text-xs font-extrabold text-[#087DEB]">
                  {product.category} • {product.netWeight}
                </span>
                <h1 className="mt-2 font-display text-4xl sm:text-5xl font-bold text-[#14335B]">
                  {product.name}
                </h1>
                <p className="mt-1 text-sm font-bold text-[#36547A]">{product.subtitle}</p>
              </div>

              <div className="rounded-2xl bg-[#FFF9E6] border-2 border-[#FFE15A] p-4 flex items-baseline justify-between">
                <div>
                  <span className="font-display text-4xl font-bold text-[#F20A75]">
                    ₹{product.price}
                  </span>
                  <span className="ml-2 text-xs font-extrabold text-[#8A5416]">
                    Sample Placeholder Price
                  </span>
                </div>
                <span className="text-xs font-bold text-[#64748B]">Frontend Demo</span>
              </div>

              <p className="text-base font-semibold leading-relaxed text-[#36547A]">
                {product.fullDescription}
              </p>

              {/* Quantity & Add */}
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <div className="inline-flex items-center rounded-full border-2 border-[#C6F0FF] bg-[#F5FCFF] px-2 py-1.5">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="p-2 text-[#14335B] hover:text-[#087DEB]"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-10 text-center text-sm font-extrabold">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="p-2 text-[#14335B] hover:text-[#087DEB]"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAdd}
                  className="btn-story-red flex-1 min-w-[210px]"
                >
                  {addedFeedback ? (
                    <>
                      <Check className="h-4 w-4" /> Added to Mamio Bag!
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="h-4 w-4" /> Add to Bag — ₹{product.price * quantity}
                    </>
                  )}
                </button>
              </div>

              {character && (
                <Link
                  to="/bath-time-fun"
                  className="flex items-center justify-between rounded-2xl border-2 border-[#C6F0FF] bg-[#EDF9FF] p-4 hover:bg-[#DCF6FF] transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <Sparkles className="h-5 w-5 text-[#F20A75]" />
                    <div>
                      <p className="text-[11px] font-extrabold uppercase text-[#087DEB]">
                        Featured Mamio Friend
                      </p>
                      <p className="text-sm font-extrabold text-[#14335B]">
                        {character.name} — {character.title} • View Bath Time Fun Gallery
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-extrabold text-[#F20A75]">View →</span>
                </Link>
              )}

              {/* Known Ingredients */}
              <div className="rounded-3xl bg-[#F5FCFF] border-2 border-[#DCF6FF] p-5 space-y-3">
                <h2 className="font-display text-xl font-bold text-[#14335B] flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-[#1FA11A]" />
                  Known Ingredients (Transparent Disclosure)
                </h2>
                <div className="flex flex-wrap gap-2">
                  {product.ingredients.map((ing) => (
                    <span
                      key={ing}
                      className="rounded-full bg-white border border-[#C6F0FF] px-3 py-1 text-xs font-extrabold text-[#14335B]"
                    >
                      {ing}
                    </span>
                  ))}
                </div>
              </div>

              {/* Usage & Care */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-[#FFFDF4] border-2 border-[#FFE9A6] p-4">
                  <h3 className="font-display text-lg font-bold text-[#14335B]">Usage Instructions</h3>
                  <ul className="mt-2 space-y-1.5 text-xs font-semibold text-[#36547A]">
                    {product.usageInstructions.map((step) => (
                      <li key={step}>• {step}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl bg-[#F3FFF4] border-2 border-[#C2F5BD] p-4">
                  <h3 className="font-display text-lg font-bold text-[#14335B]">Bar Care Tips</h3>
                  <ul className="mt-2 space-y-1.5 text-xs font-semibold text-[#36547A]">
                    {product.careInstructions.map((step) => (
                      <li key={step}>• {step}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <section className="mt-16">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#14335B] mb-8 text-center">
            More Friends from Mamio Town
          </h2>
          <div data-scroll-stagger className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {relatedProducts.map((rel, idx) => (
              <div data-scroll-item key={rel.id}>
                <ProductCard product={rel} index={idx} />
              </div>
            ))}
          </div>
        </section>
      </div>

      <MeadowDivider />

      {/* Mobile Sticky Purchase Bar */}
      <div className="fixed bottom-0 inset-x-0 z-40 border-t-2 border-white bg-[#0A4DA2] px-5 py-3.5 text-white shadow-2xl lg:hidden">
        <div className="flex items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="truncate font-display text-lg font-bold leading-tight">{product.name}</p>
            <p className="text-xs font-extrabold text-[#FFE15A]">₹{product.price * quantity} (Sample)</p>
          </div>
          <button
            type="button"
            onClick={handleAdd}
            className="btn-story-gold py-2.5 px-5 text-xs shrink-0"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            {addedFeedback ? 'Added!' : 'Add to Bag'}
          </button>
        </div>
      </div>
    </div>
  );
};
