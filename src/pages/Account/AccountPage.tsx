import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, LogOut, Package, ShoppingBag, Truck, User } from 'lucide-react';
import { useAuth } from '../../context/AuthContext/AuthContext';
import { usePageMeta } from '../../hooks/usePageMeta';

const TRACKING_STEPS = [
  'Order Placed (Demo)',
  'Packed at Mamio Studio (Demo)',
  'In Transit (Demo)',
  'Delivered (Demo)',
] as const;

export const AccountPage: React.FC = () => {
  usePageMeta('Customer Account Dashboard', 'View your Mamio demo profile, order history, and order tracking interface.');

  const { user, orders, loginDemo, logoutDemo } = useAuth();
  const [selectedOrderId, setSelectedOrderId] = useState<string>(orders[0]?.id || '');

  if (!user) {
    return (
      <div className="min-h-screen bg-fantasy-ivory pt-28 pb-24 flex items-center">
        <div className="mx-auto max-w-lg px-6 text-center">
          <div className="rounded-[2.25rem] border border-fantasy-teal/15 bg-white p-10 shadow-card">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-fantasy-teal/10 text-fantasy-teal mb-4">
              <User className="h-7 w-7" />
            </div>
            <h1 className="font-display text-4xl font-semibold text-fantasy-teal-deep">
              Customer Account Preview
            </h1>
            <p className="mt-3 text-sm text-fantasy-ink/75">
              Sign in with a local demonstration profile to inspect the customer dashboard, purchase history, and interactive order tracker.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => loginDemo('parent.demo@mamio.example', 'Demo Parent Account')}
                className="rounded-full bg-fantasy-teal px-6 py-3 text-sm font-semibold text-fantasy-ivory hover:bg-fantasy-teal-deep transition-colors"
              >
                One-Click Demo Sign In
              </button>
              <Link
                to="/login"
                className="rounded-full border border-fantasy-teal/25 px-6 py-3 text-sm font-semibold text-fantasy-teal-deep hover:border-fantasy-teal"
              >
                Go to Login Form
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const trackedOrder = orders.find((o) => o.id === selectedOrderId) || orders[0];
  const activeStepIdx = trackedOrder
    ? Math.max(0, TRACKING_STEPS.indexOf(trackedOrder.status))
    : 0;

  return (
    <div className="min-h-screen surface-storybook-sky pt-28 pb-24">
      <div className="mx-auto max-w-7xl px-6 space-y-10">
        {/* Account Banner */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-[2rem] surface-ocean-wave p-8 text-white shadow-story-card border-2 border-white">
          <div>
            <span className="editorial-kicker text-fantasy-gold">
              Customer Account Demonstration
            </span>
            <h1 className="mt-2 font-display text-4xl sm:text-5xl font-semibold">
              Hello, {user.name}
            </h1>
            <p className="mt-1 text-sm text-fantasy-ivory/75">
              {user.email} • Member since {user.joinedDate} (Local Browser Profile)
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 rounded-full bg-fantasy-gold px-5 py-2.5 text-xs font-semibold text-fantasy-teal-deep hover:bg-fantasy-ivory transition-colors"
            >
              <ShoppingBag className="h-4 w-4" /> Shop Soaps
            </Link>
            <button
              type="button"
              onClick={logoutDemo}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-xs font-semibold text-fantasy-ivory hover:bg-white/10 transition-colors"
            >
              <LogOut className="h-4 w-4" /> Sign Out
            </button>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-12 items-start">
          {/* Profile Summary */}
          <aside className="lg:col-span-4 rounded-3xl border border-fantasy-teal/15 bg-white p-7 shadow-card space-y-4">
            <h2 className="font-display text-3xl font-semibold text-fantasy-teal-deep">
              Profile Details
            </h2>
            <div className="space-y-3 text-sm">
              <div>
                <p className="text-xs uppercase tracking-widest text-fantasy-ink/50">Name</p>
                <p className="font-medium text-fantasy-teal-deep">{user.name}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-fantasy-ink/50">Email</p>
                <p className="font-medium text-fantasy-teal-deep">{user.email}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-fantasy-ink/50">Phone</p>
                <p className="font-medium text-fantasy-teal-deep">{user.phone}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-fantasy-ink/50">
                  Saved Address (Demo)
                </p>
                <p className="font-medium text-fantasy-teal-deep">{user.defaultAddress}</p>
              </div>
            </div>
          </aside>

          {/* Order Tracking & Purchase History */}
          <div className="lg:col-span-8 space-y-8">
            {/* Order Tracking Interface Demonstration */}
            {trackedOrder && (
              <div className="rounded-3xl border border-fantasy-teal/15 bg-white p-7 shadow-card">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-widest text-fantasy-teal flex items-center gap-1.5">
                      <Truck className="h-4 w-4" /> Live Order Tracking UI (Demonstration)
                    </span>
                    <h2 className="mt-1 font-display text-3xl font-semibold text-fantasy-teal-deep">
                      Order {trackedOrder.id}
                    </h2>
                  </div>
                  <span className="rounded-full bg-fantasy-gold/35 px-3.5 py-1.5 text-xs font-semibold text-fantasy-teal-deep">
                    {trackedOrder.status}
                  </span>
                </div>

                <div className="grid gap-3 sm:grid-cols-4">
                  {TRACKING_STEPS.map((step, idx) => {
                    const completed = idx <= activeStepIdx;
                    return (
                      <div
                        key={step}
                        className={`rounded-2xl border p-4 ${
                          completed
                            ? 'border-fantasy-teal bg-fantasy-teal/5'
                            : 'border-fantasy-teal/10 bg-fantasy-ivory/40 opacity-65'
                        }`}
                      >
                        <CheckCircle2
                          className={`h-5 w-5 ${
                            completed ? 'text-fantasy-teal' : 'text-fantasy-ink/30'
                          }`}
                        />
                        <p className="mt-2 text-xs font-semibold text-fantasy-teal-deep">{step}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Order History Demonstration */}
            <div className="rounded-3xl border border-fantasy-teal/15 bg-white p-7 shadow-card">
              <h2 className="font-display text-3xl font-semibold text-fantasy-teal-deep mb-5 flex items-center gap-2">
                <Package className="h-6 w-6 text-fantasy-teal" />
                Order History (Demo)
              </h2>

              <div className="space-y-4">
                {orders.map((order) => {
                  const isSelected = trackedOrder?.id === order.id;
                  return (
                    <div
                      key={order.id}
                      className={`rounded-2xl border p-5 transition-all ${
                        isSelected
                          ? 'border-fantasy-teal bg-fantasy-ivory/45'
                          : 'border-fantasy-teal/12 bg-white'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <p className="font-bold text-fantasy-teal-deep">{order.id}</p>
                          <p className="text-xs text-fantasy-ink/60">
                            {new Date(order.createdAt).toLocaleDateString('en-IN', {
                              day: 'numeric',
                              month: 'short',
                              year: 'numeric',
                            })}{' '}
                            • Payment: {order.paymentMethod.toUpperCase()}
                          </p>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="font-bold text-fantasy-teal-deep">₹{order.total}</span>
                          <button
                            type="button"
                            onClick={() => setSelectedOrderId(order.id)}
                            className="rounded-full border border-fantasy-teal/25 px-3.5 py-1.5 text-xs font-semibold text-fantasy-teal hover:bg-fantasy-teal hover:text-fantasy-ivory transition-colors"
                          >
                            {isSelected ? 'Tracking Above' : 'Track Demo'}
                          </button>
                        </div>
                      </div>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {order.items.map((item) => (
                          <span
                            key={`${order.id}-${item.productId}`}
                            className="rounded-full bg-white px-3 py-1 text-xs text-fantasy-ink/80 border border-fantasy-teal/10"
                          >
                            {item.name} × {item.quantity}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
