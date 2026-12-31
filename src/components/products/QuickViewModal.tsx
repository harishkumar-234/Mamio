import React from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ShoppingBag, X } from 'lucide-react';
import { useCart } from '../../context/CartContext/CartContext';

export const QuickViewModal: React.FC = () => {
  const { quickViewProduct, closeQuickView, addToCart } = useCart();

  return (
    <AnimatePresence>
      {quickViewProduct && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Quick view ${quickViewProduct.name}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeQuickView}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-fantasy-teal-deep/75 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96 }}
            onClick={(e) => e.stopPropagation()}
            className="relative grid w-full max-w-3xl overflow-hidden rounded-[2rem] bg-fantasy-ivory shadow-2xl md:grid-cols-12"
          >
            <button
              type="button"
              onClick={closeQuickView}
              aria-label="Close quick view"
              className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/85 text-fantasy-teal-deep hover:bg-fantasy-gold transition-colors"
            >
              <X className="h-4 w-4" />
            </button>

            <div
              className={`md:col-span-5 flex items-center justify-center bg-gradient-to-br ${quickViewProduct.accentGradient} p-8`}
            >
              <img
                src={quickViewProduct.characterImage}
                alt={quickViewProduct.name}
                className="h-52 w-auto object-contain drop-shadow-xl"
              />
            </div>

            <div className="md:col-span-7 p-7 sm:p-8 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-fantasy-teal">
                  {quickViewProduct.category} • {quickViewProduct.netWeight}
                </p>
                <h2 className="mt-1 font-display text-3xl sm:text-4xl font-semibold text-fantasy-teal-deep">
                  {quickViewProduct.name}
                </h2>
                <p className="mt-2 text-lg font-bold text-fantasy-teal">
                  {quickViewProduct.priceLabel}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-fantasy-ink/80">
                  {quickViewProduct.shortDescription}
                </p>

                <div className="mt-4">
                  <p className="text-xs font-semibold uppercase tracking-widest text-fantasy-ink/60">
                    Key Known Ingredients
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {quickViewProduct.ingredients.slice(0, 6).map((ing) => (
                      <span
                        key={ing}
                        className="rounded-full bg-white px-2.5 py-1 text-[11px] font-medium text-fantasy-teal-deep border border-fantasy-teal/15"
                      >
                        {ing}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 pt-4 border-t border-fantasy-teal/10">
                <button
                  type="button"
                  onClick={() => {
                    addToCart(quickViewProduct, 1, true);
                    closeQuickView();
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-fantasy-teal px-6 py-3 text-sm font-semibold text-fantasy-ivory hover:bg-fantasy-teal-deep transition-colors"
                >
                  <ShoppingBag className="h-4 w-4" />
                  Add to Bag
                </button>
                <Link
                  to={`/shop/${quickViewProduct.slug}`}
                  onClick={closeQuickView}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-fantasy-teal-deep hover:text-fantasy-teal"
                >
                  Full Product Details <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
