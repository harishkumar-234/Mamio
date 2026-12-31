import React from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronRight, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useCart } from '../../context/CartContext/CartContext';

export const CartDrawer: React.FC = () => {
  const {
    items,
    subtotal,
    shippingFee,
    total,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeFromCart,
  } = useCart();

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeDrawer}
            className="fixed inset-0 z-[65] bg-[#0A4DA2]/45 backdrop-blur-sm"
          />

          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Shopping Bag"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            className="fixed right-0 top-0 bottom-0 z-[66] flex w-full max-w-md flex-col bg-[#EDF9FF] shadow-2xl"
          >
            <div className="flex items-center justify-between px-6 py-5 bg-gradient-to-r from-[#087DEB] to-[#0A4DA2] text-white">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-[#FFE15A]" />
                <h2 className="font-display text-2xl font-bold">Your Mamio Bag</h2>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close shopping bag"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/15 hover:bg-white/25 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-5 space-y-3.5">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center py-12">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-[#087DEB] shadow-sm mb-4">
                    <ShoppingBag className="h-7 w-7" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#14335B]">
                    Your bag is empty!
                  </h3>
                  <p className="mt-2 text-sm font-semibold text-[#36547A] max-w-xs">
                    Pick your favourite Mamio Town friends from our soap shop.
                  </p>
                  <Link to="/shop" onClick={closeDrawer} className="mt-6 btn-story-gold">
                    Browse Soaps <ChevronRight className="h-4 w-4" />
                  </Link>
                </div>
              ) : (
                items.map(({ product, quantity }) => (
                  <div
                    key={product.id}
                    className="flex gap-3.5 rounded-2xl border-2 border-white bg-white p-3.5 shadow-sm"
                  >
                    <div
                      className={`flex h-20 w-20 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${product.accentGradient} p-2`}
                    >
                      <img
                        src={product.characterImage}
                        alt={product.name}
                        className="h-16 w-auto object-contain"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          to={`/shop/${product.slug}`}
                          onClick={closeDrawer}
                          className="font-display text-lg font-bold text-[#14335B] leading-tight hover:text-[#087DEB]"
                        >
                          {product.name}
                        </Link>
                        <button
                          type="button"
                          onClick={() => removeFromCart(product.id)}
                          aria-label={`Remove ${product.name}`}
                          className="text-[#64748B] hover:text-[#F20A75]"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <p className="text-xs font-bold text-[#64748B] mt-0.5">
                        ₹{product.price} (Sample)
                      </p>
                      <div className="mt-2.5 flex items-center justify-between">
                        <div className="inline-flex items-center rounded-full border border-[#C6F0FF] bg-[#F5FCFF]">
                          <button
                            type="button"
                            onClick={() => updateQuantity(product.id, quantity - 1)}
                            aria-label="Decrease quantity"
                            className="p-1.5 text-[#14335B]"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="px-3 text-xs font-extrabold">{quantity}</span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(product.id, quantity + 1)}
                            aria-label="Increase quantity"
                            className="p-1.5 text-[#14335B]"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <span className="font-display text-lg font-bold text-[#F20A75]">
                          ₹{product.price * quantity}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t-2 border-white bg-white p-6 space-y-4">
                <div className="space-y-1.5 text-sm font-semibold">
                  <div className="flex justify-between text-[#36547A]">
                    <span>Subtotal (Sample)</span>
                    <span>₹{subtotal}</span>
                  </div>
                  <div className="flex justify-between text-[#36547A]">
                    <span>Demo Shipping</span>
                    <span>{shippingFee === 0 ? 'Free!' : `₹${shippingFee}`}</span>
                  </div>
                  <div className="flex justify-between border-t border-[#E6F4FF] pt-2 text-lg font-display font-bold text-[#F20A75]">
                    <span>Total</span>
                    <span>₹{total}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <Link
                    to="/cart"
                    onClick={closeDrawer}
                    className="btn-atelier-outline-dark py-2.5 px-3 text-xs"
                  >
                    Full Bag
                  </Link>
                  <Link
                    to="/checkout"
                    onClick={closeDrawer}
                    className="btn-story-red py-2.5 px-3 text-xs"
                  >
                    Checkout <ChevronRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};
