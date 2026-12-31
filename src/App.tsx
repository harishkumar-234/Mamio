import React, { Suspense, lazy, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { CartProvider } from './context/CartContext/CartContext';
import { AuthProvider } from './context/AuthContext/AuthContext';
import { MainLayout } from './layouts/MainLayout';
import { LoadingScreen } from './components/loading/LoadingScreen';

// Route-based lazy loading for optimal initial bundle performance
const HomePage = lazy(() =>
  import('./pages/Home/HomePage').then((m) => ({ default: m.HomePage }))
);
const BathTimeFunPage = lazy(() =>
  import('./pages/BathTimeFun/BathTimeFunPage').then((m) => ({
    default: m.BathTimeFunPage,
  }))
);
const OurStoryPage = lazy(() =>
  import('./pages/OurStory/OurStoryPage').then((m) => ({ default: m.OurStoryPage }))
);
const ShopPage = lazy(() =>
  import('./pages/Shop/ShopPage').then((m) => ({ default: m.ShopPage }))
);
const ProductDetailsPage = lazy(() =>
  import('./pages/ProductDetails/ProductDetailsPage').then((m) => ({
    default: m.ProductDetailsPage,
  }))
);
const CartPage = lazy(() =>
  import('./pages/Cart/CartPage').then((m) => ({ default: m.CartPage }))
);
const CheckoutPage = lazy(() =>
  import('./pages/Checkout/CheckoutPage').then((m) => ({ default: m.CheckoutPage }))
);
const LoginPage = lazy(() =>
  import('./pages/Login/LoginPage').then((m) => ({ default: m.LoginPage }))
);
const RegisterPage = lazy(() =>
  import('./pages/Register/RegisterPage').then((m) => ({ default: m.RegisterPage }))
);
const AccountPage = lazy(() =>
  import('./pages/Account/AccountPage').then((m) => ({ default: m.AccountPage }))
);
const ContactPage = lazy(() =>
  import('./pages/Contact/ContactPage').then((m) => ({ default: m.ContactPage }))
);

const RouteFallback: React.FC = () => (
  <div className="flex min-h-[70vh] items-center justify-center bg-fantasy-teal-deep text-fantasy-gold">
    <span className="text-xs font-semibold uppercase tracking-[0.26em]">
      Opening Mamio Town...
    </span>
  </div>
);

export const App: React.FC = () => {
  const [hasLoaded, setHasLoaded] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem('mamio_intro_seen') === '1';
    } catch {
      return false;
    }
  });

  const handleLoadingComplete = () => {
    setHasLoaded(true);
    try {
      sessionStorage.setItem('mamio_intro_seen', '1');
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <AuthProvider>
      <CartProvider>
        <BrowserRouter>
          {!hasLoaded && <LoadingScreen onComplete={handleLoadingComplete} />}
          <Suspense fallback={<RouteFallback />}>
            <Routes>
              <Route element={<MainLayout />}>
                <Route path="/" element={<HomePage />} />
                <Route path="/bath-time-fun" element={<BathTimeFunPage />} />
                <Route path="/our-story" element={<OurStoryPage />} />
                <Route path="/shop" element={<ShopPage />} />
                <Route path="/shop/:slug" element={<ProductDetailsPage />} />
                <Route path="/cart" element={<CartPage />} />
                <Route path="/checkout" element={<CheckoutPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/account" element={<AccountPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Route>
            </Routes>
          </Suspense>
        </BrowserRouter>
      </CartProvider>
    </AuthProvider>
  );
};

export default App;
