import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Navbar } from '../components/navigation/Navbar';
import { Footer } from '../components/footer/Footer';
import { CartDrawer } from '../components/shopping/CartDrawer';
import { QuickViewModal } from '../components/products/QuickViewModal';
import { GlobalScrollBubbles } from '../components/common/GlobalScrollBubbles';
import { useSmoothScroll } from '../hooks/useSmoothScroll';

export const MainLayout: React.FC = () => {
  const { pathname } = useLocation();
  useSmoothScroll();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 160);
    return () => window.clearTimeout(id);
  }, [pathname]);

  return (
    <div className="relative flex min-h-screen flex-col bg-[#EDF9FF] text-[#14335B]">
      <GlobalScrollBubbles />
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <CartDrawer />
      <QuickViewModal />
    </div>
  );
};
