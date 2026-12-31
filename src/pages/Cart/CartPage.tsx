import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ChevronRight, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useCart } from '../../context/CartContext/CartContext';
import { WoodSignHeading } from '../../components/common/WoodSignHeading';
import { MeadowDivider, StorybookSkyBackdrop } from '../../components/common/StorybookDecor';
import { usePageMeta } from '../../hooks/usePageMeta';

export const CartPage: React.FC = () => {
  usePageMeta('Shopping Bag', 'Review your selected Mamio kids’ soaps before proceeding to demo checkout.');

  const { items, subtotal, shippingFee, total, updateQuantity, removeFromCart, clearCart } =
    useCart();

  return (
    <div className="min-h-screen relative overflow-hidden surface-storybook-sky pt-28">
      <StorybookSkyBackdrop />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-6 pb-16">
        <WoodSignHeading title="Your Shopping Bag" subtitle="Frontend Shopping Demonstration" />

        <div className="mt-6 flex justify-center">
          <Link
            to="/shop"
            className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#0A4DA2] hover:text-[#F20A75]"
          >
            <ArrowLeft className="h-4 w-4" /> Continue Shopping
          </Link>
        </div>

        {items.length === 0 ? (
          <div className="mt-10 story-card rounded-[2.5rem] p-14 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#DCF6FF] text-[#087DEB] mb-4">
              <ShoppingBag className="h-7 w-7" />
            </div>
            <h2 className="font-display text-3xl font-bold text-[#14335B]">
              Your Mamio bag is empty
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm font-semibold text-[#36547A]">
              Add sample kids’ soap bars featuring Raul, Chiyan, Bubble, Rollo, Chumbo, or Bumper to experience the full checkout demonstration.
            </p>
            <Link to="/shop" className="mt-7 btn-story-gold">
              Explore Our Soaps <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <div className="mt-10 grid gap-8 lg:grid-cols-12 items-start">
            <div className="lg:col-span-8 space-y-4">
              {items.map(({ product, quantity }) => (
                <div
                  key={product.id}
                  className="story-card flex flex-col sm:flex-row items-start sm:items-center gap-5 rounded-3xl p-5"
                >
                  <div
                    className={`flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${product.accentGradient} p-2 border-2 border-white`}
                  >
                    <img
                      src={product.characterImage}
                      alt={product.name}
                      className="h-18 w-auto object-contain"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="text-[11px] font-extrabold uppercase text-[#087DEB]">
                      {product.category}
                    </p>
                    <Link
                      to={`/shop/${product.slug}`}
                      className="font-display text-2xl font-bold text-[#14335B] hover:text-[#F20A75]"
                    >
                      {product.name}
                    </Link>
                    <p className="text-xs font-bold text-[#64748B] mt-0.5">{product.priceLabel}</p>
                  </div>

                  <div className="flex items-center gap-4 self-end sm:self-center">
                    <div className="inline-flex items-center rounded-full border-2 border-[#C6F0FF] bg-[#F5FCFF]">
                      <button
                        type="button"
                        onClick={() => updateQuantity(product.id, quantity - 1)}
                        aria-label="Decrease quantity"
                        className="p-2 text-[#14335B] hover:text-[#087DEB]"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="px-3 text-sm font-extrabold">{quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(product.id, quantity + 1)}
                        aria-label="Increase quantity"
                        className="p-2 text-[#14335B] hover:text-[#087DEB]"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <p className="w-20 text-right font-display text-xl font-bold text-[#F20A75]">
                      ₹{product.price * quantity}
                    </p>

                    <button
                      type="button"
                      onClick={() => removeFromCart(product.id)}
                      aria-label={`Remove ${product.name}`}
                      className="text-[#64748B] hover:text-[#F20A75] transition-colors"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={clearCart}
                  className="text-xs font-extrabold text-[#64748B] hover:text-[#F20A75]"
                >
                  Clear Bag
                </button>
              </div>
            </div>

            <aside className="lg:col-span-4 story-card rounded-[2.25rem] p-7 space-y-5">
              <h2 className="font-display text-3xl font-bold text-[#14335B]">Order Summary</h2>
              <div className="space-y-2.5 text-sm font-semibold">
                <div className="flex justify-between text-[#36547A]">
                  <span>Subtotal (Sample)</span>
                  <span>₹{subtotal}</span>
                </div>
                <div className="flex justify-between text-[#36547A]">
                  <span>Demo Shipping</span>
                  <span>{shippingFee === 0 ? 'Free!' : `₹${shippingFee}`}</span>
                </div>
                <div className="border-t-2 border-[#E6F4FF] pt-3 flex justify-between text-xl font-display font-bold text-[#F20A75]">
                  <span>Total</span>
                  <span>₹{total}</span>
                </div>
              </div>

              <Link to="/checkout" className="btn-story-red w-full">
                Proceed to Checkout Demo <ChevronRight className="h-4 w-4" />
              </Link>
              <p className="text-[11px] font-semibold text-center text-[#64748B]">
                Frontend demo only — no real payments are charged.
              </p>
            </aside>
          </div>
        )}
      </div>

      <MeadowDivider />
    </div>
  );
};
