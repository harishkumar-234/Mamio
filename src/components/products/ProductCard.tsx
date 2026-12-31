import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Eye, ShoppingBag } from 'lucide-react';
import { MamioProduct } from '../../data/products/products';
import { useCart } from '../../context/CartContext/CartContext';
import { PrismTiltCard } from '../common/PrismTiltCard';

interface ProductCardProps {
  product: MamioProduct;
  index?: number;
}

const ARCH_THEMES = [
  {
    archBg: 'from-[#FFD2DD] via-[#FFEBF0] to-[#FFF6F8]',
    ribbon: 'bg-gradient-to-b from-[#FF3B5C] to-[#D9163B]',
    btn: 'bg-gradient-to-b from-[#FF4D6D] to-[#D9163B] shadow-[0_4px_0_#9E0B26]',
  },
  {
    archBg: 'from-[#BEE6FF] via-[#E1F4FF] to-[#F5FBFF]',
    ribbon: 'bg-gradient-to-b from-[#1E96FF] to-[#0867D2]',
    btn: 'bg-gradient-to-b from-[#33A1FF] to-[#0867D2] shadow-[0_4px_0_#054494]',
  },
  {
    archBg: 'from-[#FBCFE8] via-[#FCE7F3] to-[#FFF5FA]',
    ribbon: 'bg-gradient-to-b from-[#FF2E93] to-[#D60B6C]',
    btn: 'bg-gradient-to-b from-[#FF47A1] to-[#D60B6C] shadow-[0_4px_0_#96054A]',
  },
  {
    archBg: 'from-[#C8F7C5] via-[#E7FDE5] to-[#F5FFF4]',
    ribbon: 'bg-gradient-to-b from-[#3BD135] to-[#1D9A24]',
    btn: 'bg-gradient-to-b from-[#51DF4A] to-[#1D9A24] shadow-[0_4px_0_#136818]',
  },
  {
    archBg: 'from-[#FFF0A6] via-[#FFF8D6] to-[#FFFDF0]',
    ribbon: 'bg-gradient-to-b from-[#FFB703] to-[#E68A00]',
    btn: 'bg-gradient-to-b from-[#FFCA28] to-[#E68A00] shadow-[0_4px_0_#A66200]',
  },
  {
    archBg: 'from-[#FFD9B3] via-[#FFF0E0] to-[#FFF9F2]',
    ribbon: 'bg-gradient-to-b from-[#FF7B1C] to-[#DF5507]',
    btn: 'bg-gradient-to-b from-[#FF8C33] to-[#DF5507] shadow-[0_4px_0_#9A3904]',
  },
];

/**
 * Storybook Pastel-Arch Product Card styled directly after the reference artboard:
 * Soft rounded pastel arch frame, color-coded character ribbon banner, glossy 3D pill buttons,
 * and interactive 3D magnetic tilt sheen.
 */
export const ProductCard: React.FC<ProductCardProps> = ({ product, index = 0 }) => {
  const { addToCart, openQuickView } = useCart();
  const theme = ARCH_THEMES[index % ARCH_THEMES.length];

  return (
    <PrismTiltCard className="rounded-[2rem]" maxTilt={6}>
      <article className="group flex h-full flex-col overflow-hidden rounded-[2rem] border-[3px] border-white bg-white shadow-story-card transition-all duration-300 hover:-translate-y-1.5">
        {/* Pastel Arch Stage */}
        <div
          className={`relative flex h-56 flex-col items-center justify-center bg-gradient-to-b ${theme.archBg} px-6 pt-8 pb-4 overflow-hidden`}
        >
          {/* Floating decorative soap bubbles */}
          <span aria-hidden="true" className="pointer-events-none absolute top-4 left-4 h-7 w-7 rounded-full bubble-orb opacity-85" />
          <span aria-hidden="true" className="pointer-events-none absolute top-10 right-5 h-5 w-5 rounded-full bubble-orb opacity-80" />

          <button
            type="button"
            onClick={() => openQuickView(product)}
            aria-label={`Quick view ${product.name}`}
            className="absolute right-3.5 top-3.5 z-10 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#14335B] shadow-sm hover:bg-[#FFE15A] transition-colors"
          >
            <Eye className="h-4 w-4" />
          </button>

          <Link
            to={`/shop/${product.slug}`}
            className="relative z-10 flex items-center justify-center"
          >
            <img
              src={product.characterImage}
              alt={product.name}
              loading="lazy"
              className="h-40 sm:h-44 w-auto object-contain drop-shadow-[0_14px_18px_rgba(20,51,91,0.22)] transition-transform duration-500 group-hover:scale-105 group-hover:-translate-y-1"
            />
          </Link>
        </div>

        {/* Vibrant Color-Coded Ribbon Banner */}
        <div className={`${theme.ribbon} px-4 py-2.5 text-center text-white shadow-inner`}>
          <Link to={`/shop/${product.slug}`}>
            <h3 className="font-display text-xl font-bold leading-tight drop-shadow-[0_1px_0_rgba(0,0,0,0.2)]">
              {product.name}
            </h3>
          </Link>
        </div>

        {/* Clean Crisp White Storybook Lower Card */}
        <div className="flex flex-1 flex-col justify-between p-5 text-center">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#087DEB]">
              {product.netWeight}
            </p>
            <p className="mt-2 text-xs sm:text-sm font-semibold leading-relaxed text-[#36547A] line-clamp-2">
              {product.shortDescription}
            </p>
          </div>

          <div className="mt-4 pt-3 border-t border-[#E6F4FF] space-y-3">
            <div>
              <span className="font-display text-2xl font-bold text-[#14335B]">
                ₹{product.price}
              </span>
              <span className="ml-1.5 text-[11px] font-bold text-[#64748B]">(Sample)</span>
            </div>

            <div className="flex items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => addToCart(product, 1, true)}
                className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-full ${theme.btn} px-4 py-2.5 text-xs font-extrabold text-white transition-all hover:brightness-105 active:translate-y-0.5`}
              >
                <ShoppingBag className="h-3.5 w-3.5" />
                Add to Bag
              </button>
              <Link
                to={`/shop/${product.slug}`}
                aria-label={`View details for ${product.name}`}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#C6F0FF] bg-[#EDF9FF] text-[#0A4DA2] hover:bg-[#087DEB] hover:text-white transition-colors shrink-0"
              >
                <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </article>
    </PrismTiltCard>
  );
};
