import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, ShoppingBag, User, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { MamioLogo } from '../common/MamioLogo';
import { useCart } from '../../context/CartContext/CartContext';
import { useAuth } from '../../context/AuthContext/AuthContext';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Our Story', to: '/our-story' },
  { label: 'Shop', to: '/shop' },
  { label: 'Bath Time Fun', to: '/bath-time-fun' },
  { label: 'Contact', to: '/contact' },
];

export const Navbar: React.FC = () => {
  const { totalItems, openDrawer } = useCart();
  const { user } = useAuth();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 px-3 sm:px-6 pt-3 pointer-events-none">
        <nav
          aria-label="Primary Navigation"
          className="pointer-events-auto mx-auto flex max-w-7xl items-center justify-between rounded-full px-4 sm:px-6 py-2 glass-nav"
        >
          {/* Protected Original Mamio Logo */}
          <Link
            to="/"
            aria-label="MAMIO Home"
            className="flex items-center shrink-0 rounded-full py-0.5 focus-visible:outline-none"
          >
            <MamioLogo size="sm" priority />
          </Link>

          {/* Friendly Storybook Links */}
          <ul className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `rounded-full px-4 py-2 text-sm font-extrabold tracking-wide transition-all duration-200 ${isActive
                      ? 'bg-[#FFE15A] text-[#5B2B04] shadow-sm'
                      : 'text-[#14335B] hover:bg-[#DCF6FF] hover:text-[#087DEB]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Right Action Controls */}
          <div className="flex items-center gap-2">
            <Link
              to={user ? '/account' : '/login'}
              aria-label={user ? `Account (${user.name})` : 'Customer Login'}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F8FF] px-3.5 py-2 text-xs font-extrabold text-[#14335B] hover:bg-[#C6F0FF] transition-colors"
            >
              <User className="h-4 w-4 text-[#087DEB]" />
              <span className="hidden sm:inline">{user ? user.name.split(' ')[0] : 'Account'}</span>
            </Link>

            <button
              type="button"
              onClick={openDrawer}
              aria-label={`Open shopping bag (${totalItems} items)`}
              className="relative inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-[#FF4F87] via-[#F20A75] to-[#D4065E] border-2 border-[#FFA8C5] px-4 py-2 text-xs font-extrabold text-white shadow-[0_3px_0_#A3044A] hover:-translate-y-0.5 transition-all"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Bag</span>
              <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#FFE15A] px-1.5 text-[11px] font-black text-[#5B2B04]">
                {totalItems}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#E8F8FF] text-[#14335B] hover:bg-[#C6F0FF] transition-colors"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Cheerful Storybook Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 surface-storybook-sky pt-24 px-6 pb-8 flex flex-col justify-between lg:hidden overflow-y-auto"
          >
            <nav aria-label="Mobile Navigation" className="space-y-2.5">
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `block rounded-2xl px-5 py-3.5 font-display text-2xl font-bold transition-all ${isActive
                      ? 'bg-[#FFE15A] text-[#5B2B04] shadow-[0_4px_0_#C47606]'
                      : 'bg-white/85 text-[#14335B] hover:bg-white shadow-sm'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <div className="mt-8 rounded-2xl bg-white/90 p-4 flex items-center justify-between text-xs font-extrabold uppercase tracking-wider text-[#14335B] shadow-sm">
              <Link to={user ? '/account' : '/login'} className="hover:text-[#087DEB]">
                {user ? user.name : 'Account / Login'}
              </Link>
              <Link to="/cart" className="text-[#F20A75]">
                Bag ({totalItems})
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
