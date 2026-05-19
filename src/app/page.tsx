'use client';

import { useStore, type PageName } from '@/lib/store';
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, lazy, Suspense } from 'react';

// Lazy load all page components for better performance
const HomePage = lazy(() => import('@/components/store/HomePage'));
const ProductListPage = lazy(() => import('@/components/store/ProductListPage'));
const ProductDetailPage = lazy(() => import('@/components/store/ProductDetailPage'));
const CheckoutPage = lazy(() => import('@/components/store/CheckoutPage'));
const AboutPage = lazy(() => import('@/components/store/AboutPage'));
const ContactPage = lazy(() => import('@/components/store/ContactPage'));
const TermsPage = lazy(() => import('@/components/store/TermsPage'));
const PrivacyPage = lazy(() => import('@/components/store/PrivacyPage'));
const ReturnsPage = lazy(() => import('@/components/store/ReturnsPage'));
const FAQPage = lazy(() => import('@/components/store/FAQPage'));
const OrderConfirmationPage = lazy(() => import('@/components/store/OrderConfirmationPage'));
const OrderSuccessPage = lazy(() => import('@/components/store/OrderSuccessPage'));

import Header from '@/components/store/Header';
import Footer from '@/components/store/Footer';
import CartDrawer from '@/components/store/CartDrawer';

// Page content loader
function PageLoader() {
  return (
    <div className="flex items-center justify-center min-h-[50vh]">
      <div className="flex flex-col items-center gap-4">
        <div className="w-10 h-10 border-3 border-amber-200 border-t-amber-600 rounded-full animate-spin" />
        <p className="text-muted-foreground text-sm">Loading...</p>
      </div>
    </div>
  );
}

// Page renderer
function PageContent({ page }: { page: PageName }) {
  return (
    <Suspense fallback={<PageLoader />}>
      <AnimatePresence mode="wait">
        <motion.div
          key={page}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
        >
          {page === 'home' && <HomePage />}
          {page === 'products' && <ProductListPage />}
          {page === 'product-detail' && <ProductDetailPage />}
          {page === 'checkout' && <CheckoutPage />}
          {page === 'about' && <AboutPage />}
          {page === 'contact' && <ContactPage />}
          {page === 'terms' && <TermsPage />}
          {page === 'privacy' && <PrivacyPage />}
          {page === 'returns' && <ReturnsPage />}
          {page === 'faq' && <FAQPage />}
          {page === 'order-confirmation' && <OrderConfirmationPage />}
          {page === 'order-success' && <OrderSuccessPage />}
          {page === 'cart' && <CheckoutPage />}
        </motion.div>
      </AnimatePresence>
    </Suspense>
  );
}

export default function Home() {
  const { currentPage } = useStore();

  // Handle hash-based navigation for browser back/forward
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.slice(1);
      if (hash) {
        try {
          const state = JSON.parse(decodeURIComponent(hash));
          if (state.page) {
            useStore.getState().navigateTo({
              page: state.page,
              category: state.category,
              productSlug: state.productSlug,
            });
          }
        } catch {
          // Invalid hash, ignore
        }
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Update URL hash on navigation
  useEffect(() => {
    const state = useStore.getState();
    const hashState: Record<string, string> = { page: currentPage };
    if (state.currentCategory) hashState.category = state.currentCategory;
    if (state.currentProductSlug) hashState.productSlug = state.currentProductSlug;

    const newHash = encodeURIComponent(JSON.stringify(hashState));
    if (window.location.hash.slice(1) !== newHash) {
      window.history.replaceState(null, '', `#${newHash}`);
    }
  }, [currentPage]);

  // Handle session_id in URL for order-success page (Atlas redirect)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const sessionId = params.get('session_id');
    if (sessionId) {
      // Navigate to order-success page if we have a session_id
      useStore.getState().navigateTo({ page: 'order-success' });
      // Clean up URL
      window.history.replaceState(null, '', window.location.pathname);
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1">
        <PageContent page={currentPage} />
      </main>
      <Footer />
      <CartDrawer />
    </div>
  );
}
