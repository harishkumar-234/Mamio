import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  CreditCard,
  ShieldAlert,
  Smartphone,
  Truck,
} from 'lucide-react';
import { useCart } from '../../context/CartContext/CartContext';
import { useAuth } from '../../context/AuthContext/AuthContext';
import { DemoOrder, PaymentMethod } from '../../services/api';
import { MamioLogo } from '../../components/common/MamioLogo';
import { usePageMeta } from '../../hooks/usePageMeta';

const PAYMENT_OPTIONS: Array<{
  id: PaymentMethod;
  label: string;
  desc: string;
  icon: React.ReactNode;
}> = [
  {
    id: 'upi',
    label: 'UPI (Demo UI)',
    desc: 'Simulated UPI handle preview — no live payment request sent.',
    icon: <Smartphone className="h-5 w-5" />,
  },
  {
    id: 'card',
    label: 'Debit / Credit Cards (Demo UI)',
    desc: 'Interactive card option preview — do not enter real card numbers.',
    icon: <CreditCard className="h-5 w-5" />,
  },
  {
    id: 'netbanking',
    label: 'Net Banking (Demo UI)',
    desc: 'Simulated bank selection preview — no external bank redirect.',
    icon: <Building2 className="h-5 w-5" />,
  },
  {
    id: 'cod',
    label: 'Cash on Delivery (Demo UI)',
    desc: 'Simulated pay-on-delivery option for frontend order flow.',
    icon: <Truck className="h-5 w-5" />,
  },
];

export const CheckoutPage: React.FC = () => {
  usePageMeta('Checkout Demonstration', 'Frontend-only Mamio checkout experience supporting guest checkout and simulated payment options.');

  const { items, subtotal, shippingFee, total, clearCart } = useCart();
  const { user, placeDemoOrder } = useAuth();

  const [customerName, setCustomerName] = useState(user?.name || '');
  const [customerEmail, setCustomerEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [address, setAddress] = useState(user?.defaultAddress || '');
  const [city, setCity] = useState('Bengaluru');
  const [pincode, setPincode] = useState('560001');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('upi');
  const [demoUpiHandle, setDemoUpiHandle] = useState('parent@demo-upi');
  const [demoBank, setDemoBank] = useState('Sample National Bank (Demo)');
  const [confirmedOrder, setConfirmedOrder] = useState<DemoOrder | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;

    const order = placeDemoOrder({
      items: items.map(({ product, quantity }) => ({
        productId: product.id,
        slug: product.slug,
        name: product.name,
        price: product.price,
        quantity,
        image: product.characterImage,
      })),
      subtotal,
      shipping: shippingFee,
      total,
      paymentMethod,
      customerName: customerName.trim() || 'Guest Family Shopper',
      customerEmail: customerEmail.trim() || 'guest@mamio.example',
      shippingAddress: `${address}, ${city} ${pincode}`,
      isGuest: !user,
    });

    clearCart();
    setConfirmedOrder(order);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (confirmedOrder) {
    return (
      <div className="min-h-screen surface-storybook-sky pt-28 pb-24">
        <div className="mx-auto max-w-3xl px-6">
          <div className="rounded-[2.5rem] border border-fantasy-teal/15 bg-white p-8 sm:p-12 shadow-card text-center">
            <div className="mx-auto mb-5 flex justify-center">
              <MamioLogo size="md" />
            </div>
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-fantasy-teal/10 text-fantasy-teal mb-4">
              <CheckCircle2 className="h-9 w-9" />
            </div>
            <span className="editorial-kicker text-fantasy-teal">
              Order Confirmation Demonstration
            </span>
            <h1 className="mt-2 font-display text-4xl sm:text-5xl font-semibold text-fantasy-teal-deep">
              Thank You for Visiting Mamio Town!
            </h1>
            <p className="mt-3 text-sm sm:text-base text-fantasy-ink/75 max-w-lg mx-auto">
              Your frontend demonstration order <strong>{confirmedOrder.id}</strong> has been saved locally in your browser. No real payment was charged and no physical shipment was initiated.
            </p>

            <div className="mt-8 rounded-3xl bg-fantasy-ivory/80 p-6 text-left text-sm space-y-2.5">
              <div className="flex justify-between">
                <span className="text-fantasy-ink/65">Demo Order Reference</span>
                <span className="font-bold text-fantasy-teal-deep">{confirmedOrder.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-fantasy-ink/65">Shopper</span>
                <span className="font-medium">{confirmedOrder.customerName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-fantasy-ink/65">Selected Demo Payment</span>
                <span className="font-medium uppercase">{confirmedOrder.paymentMethod}</span>
              </div>
              <div className="flex justify-between border-t border-fantasy-teal/10 pt-2.5 text-base font-bold text-fantasy-teal-deep">
                <span>Demo Total</span>
                <span>₹{confirmedOrder.total}</span>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/account"
                className="inline-flex items-center gap-2 rounded-full bg-fantasy-teal px-7 py-3.5 text-sm font-semibold text-fantasy-ivory hover:bg-fantasy-teal-deep transition-colors"
              >
                View Demo Order Tracking <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 rounded-full border border-fantasy-teal/25 px-7 py-3.5 text-sm font-semibold text-fantasy-teal-deep hover:border-fantasy-teal transition-colors"
              >
                Continue Exploring Shop
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen surface-storybook-sky pt-28 pb-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-8">
          <span className="editorial-kicker text-fantasy-teal">Frontend Checkout Preview</span>
          <h1 className="mt-2 font-display text-5xl font-semibold text-fantasy-teal-deep">
            Checkout Demonstration
          </h1>
          <div className="mt-4 flex items-start gap-3 rounded-2xl border border-fantasy-teal/20 bg-white p-4 text-xs sm:text-sm text-fantasy-ink/80">
            <ShieldAlert className="h-5 w-5 shrink-0 text-fantasy-teal mt-0.5" />
            <p>
              <strong>Frontend UI Demonstration Only:</strong> This checkout flow simulates guest or customer ordering using local browser state. Do not enter real credit card, debit card, or banking credentials.
            </p>
          </div>
        </div>

        {items.length === 0 ? (
          <div className="rounded-3xl border border-fantasy-teal/15 bg-white p-12 text-center">
            <h2 className="font-display text-3xl font-semibold text-fantasy-teal-deep">
              No items in your bag yet
            </h2>
            <Link
              to="/shop"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-fantasy-teal px-6 py-3 text-sm font-semibold text-fantasy-ivory"
            >
              Return to Shop <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="grid gap-10 lg:grid-cols-12 items-start">
            <div className="lg:col-span-7 space-y-6">
              {/* Guest / Customer Status */}
              <div className="rounded-3xl border border-fantasy-teal/15 bg-white p-6 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-fantasy-teal">
                    {user ? 'Signed In (Demo Account)' : 'Guest Checkout Enabled'}
                  </p>
                  <p className="text-sm text-fantasy-ink/75 mt-0.5">
                    {user
                      ? `Checking out as ${user.name} (${user.email})`
                      : 'Complete your demo order as a guest, or sign in to save under your demo profile.'}
                  </p>
                </div>
                {!user && (
                  <Link
                    to="/login"
                    className="rounded-full border border-fantasy-teal/25 px-4 py-2 text-xs font-semibold text-fantasy-teal-deep hover:border-fantasy-teal"
                  >
                    Sign In / Register
                  </Link>
                )}
              </div>

              {/* Shipping Info */}
              <div className="rounded-3xl border border-fantasy-teal/15 bg-white p-7 space-y-4">
                <h2 className="font-display text-3xl font-semibold text-fantasy-teal-deep">
                  1. Delivery Details (Demo)
                </h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="chk-name" className="block text-xs font-semibold uppercase tracking-wider text-fantasy-ink/70 mb-1.5">
                      Full Name
                    </label>
                    <input
                      id="chk-name"
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Parent / Guardian Name"
                      className="w-full rounded-xl border border-fantasy-teal/20 bg-fantasy-ivory/40 px-4 py-2.5 text-sm focus:border-fantasy-teal focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="chk-email" className="block text-xs font-semibold uppercase tracking-wider text-fantasy-ink/70 mb-1.5">
                      Email Address
                    </label>
                    <input
                      id="chk-email"
                      type="email"
                      required
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      placeholder="parent@example.com"
                      className="w-full rounded-xl border border-fantasy-teal/20 bg-fantasy-ivory/40 px-4 py-2.5 text-sm focus:border-fantasy-teal focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="chk-phone" className="block text-xs font-semibold uppercase tracking-wider text-fantasy-ink/70 mb-1.5">
                      Phone Number (Demo)
                    </label>
                    <input
                      id="chk-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98000 00000"
                      className="w-full rounded-xl border border-fantasy-teal/20 bg-fantasy-ivory/40 px-4 py-2.5 text-sm focus:border-fantasy-teal focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="chk-city" className="block text-xs font-semibold uppercase tracking-wider text-fantasy-ink/70 mb-1.5">
                      City & PIN
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        id="chk-city"
                        type="text"
                        required
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full rounded-xl border border-fantasy-teal/20 bg-fantasy-ivory/40 px-3 py-2.5 text-sm focus:border-fantasy-teal focus:outline-none"
                      />
                      <input
                        aria-label="PIN Code"
                        type="text"
                        required
                        value={pincode}
                        onChange={(e) => setPincode(e.target.value)}
                        className="w-full rounded-xl border border-fantasy-teal/20 bg-fantasy-ivory/40 px-3 py-2.5 text-sm focus:border-fantasy-teal focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
                <div>
                  <label htmlFor="chk-address" className="block text-xs font-semibold uppercase tracking-wider text-fantasy-ink/70 mb-1.5">
                    Street Address (Sample)
                  </label>
                  <input
                    id="chk-address"
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="House / Flat No., Street, Landmark"
                    className="w-full rounded-xl border border-fantasy-teal/20 bg-fantasy-ivory/40 px-4 py-2.5 text-sm focus:border-fantasy-teal focus:outline-none"
                  />
                </div>
              </div>

              {/* Payment UI Demonstrations */}
              <div className="rounded-3xl border border-fantasy-teal/15 bg-white p-7 space-y-4">
                <h2 className="font-display text-3xl font-semibold text-fantasy-teal-deep">
                  2. Payment Option (UI Demonstration Only)
                </h2>
                <div className="grid gap-3 sm:grid-cols-2">
                  {PAYMENT_OPTIONS.map((opt) => {
                    const selected = paymentMethod === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setPaymentMethod(opt.id)}
                        className={`flex flex-col items-start gap-2 rounded-2xl border p-4 text-left transition-all ${
                          selected
                            ? 'border-fantasy-teal bg-fantasy-teal/5 ring-1 ring-fantasy-teal'
                            : 'border-fantasy-teal/15 hover:border-fantasy-teal/40'
                        }`}
                      >
                        <div className="flex items-center gap-2 text-fantasy-teal-deep font-semibold text-sm">
                          {opt.icon}
                          <span>{opt.label}</span>
                        </div>
                        <p className="text-xs text-fantasy-ink/65">{opt.desc}</p>
                      </button>
                    );
                  })}
                </div>

                {/* Contextual Safe Demo Sub-UI */}
                {paymentMethod === 'upi' && (
                  <div className="rounded-2xl bg-fantasy-ivory/70 p-4 space-y-2">
                    <label htmlFor="demo-upi" className="block text-xs font-semibold text-fantasy-teal-deep">
                      Sample UPI ID Preview (Not Charged)
                    </label>
                    <input
                      id="demo-upi"
                      type="text"
                      value={demoUpiHandle}
                      onChange={(e) => setDemoUpiHandle(e.target.value)}
                      className="w-full rounded-xl border border-fantasy-teal/20 bg-white px-4 py-2 text-sm"
                    />
                  </div>
                )}

                {paymentMethod === 'card' && (
                  <div className="rounded-2xl bg-fantasy-ivory/70 p-4 text-xs text-fantasy-ink/80">
                    Card payment UI is displayed in safe preview mode. Real card inputs are intentionally disabled until a PCI-compliant payment gateway is integrated on the backend.
                  </div>
                )}

                {paymentMethod === 'netbanking' && (
                  <div className="rounded-2xl bg-fantasy-ivory/70 p-4 space-y-2">
                    <label htmlFor="demo-bank" className="block text-xs font-semibold text-fantasy-teal-deep">
                      Select Simulated Bank
                    </label>
                    <select
                      id="demo-bank"
                      value={demoBank}
                      onChange={(e) => setDemoBank(e.target.value)}
                      className="w-full rounded-xl border border-fantasy-teal/20 bg-white px-4 py-2 text-sm"
                    >
                      <option>Sample National Bank (Demo)</option>
                      <option>Mamio Community Bank (Demo)</option>
                      <option>Botanical Trust Bank (Demo)</option>
                    </select>
                  </div>
                )}

                {paymentMethod === 'cod' && (
                  <div className="rounded-2xl bg-fantasy-ivory/70 p-4 text-xs text-fantasy-ink/80">
                    Simulated Cash on Delivery selected. Complete the demo order below to preview the order confirmation & tracking experience.
                  </div>
                )}
              </div>
            </div>

            {/* Order Review Sidebar */}
            <aside className="lg:col-span-5 rounded-[2rem] surface-ocean-wave p-7 text-white shadow-story-card border-2 border-white space-y-5">
              <h2 className="font-display text-3xl font-semibold text-fantasy-gold">
                Order Review
              </h2>

              <ul className="space-y-3 max-h-64 overflow-y-auto pr-1">
                {items.map(({ product, quantity }) => (
                  <li key={product.id} className="flex items-center justify-between gap-3 text-sm">
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={product.characterImage}
                        alt={product.name}
                        className="h-10 w-10 rounded-lg bg-white/10 p-1 object-contain"
                      />
                      <div className="min-w-0">
                        <p className="truncate font-medium">{product.name}</p>
                        <p className="text-xs text-fantasy-ivory/65">Qty {quantity}</p>
                      </div>
                    </div>
                    <span className="font-semibold text-fantasy-gold shrink-0">
                      ₹{product.price * quantity}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="space-y-2 border-t border-white/15 pt-4 text-sm">
                <div className="flex justify-between text-fantasy-ivory/80">
                  <span>Subtotal (Sample)</span>
                  <span>₹{subtotal}</span>
                </div>
                <div className="flex justify-between text-fantasy-ivory/80">
                  <span>Demo Shipping</span>
                  <span>{shippingFee === 0 ? 'Complimentary' : `₹${shippingFee}`}</span>
                </div>
                <div className="flex justify-between border-t border-white/15 pt-3 text-lg font-bold text-fantasy-gold">
                  <span>Total (Demo)</span>
                  <span>₹{total}</span>
                </div>
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-fantasy-gold px-6 py-4 text-sm font-semibold text-fantasy-teal-deep hover:bg-fantasy-ivory transition-colors"
              >
                Place Demo Order <ArrowRight className="h-4 w-4" />
              </button>
            </aside>
          </form>
        )}
      </div>
    </div>
  );
};
