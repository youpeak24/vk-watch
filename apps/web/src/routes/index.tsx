import React, { Suspense, lazy, useEffect, useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { SearchModal } from '../components/common/SearchModal';
import { BackgroundWatchAesthetics } from '../components/common/BackgroundWatchAesthetics';
import { PageStage, usePageTransition } from '../animations/transitions';
import { Preloader } from '../components/common/Preloader';

// Storefront Pages
import { HomePage } from '../pages/HomePage';

// Route-level code splitting: each page is fetched only when first visited
const ShopPage = lazy(() => import('../pages/ShopPage').then((m) => ({ default: m.ShopPage })));
const CollectionsPage = lazy(() => import('../pages/CollectionsPage').then((m) => ({ default: m.CollectionsPage })));
const CollectionDetailPage = lazy(() => import('../pages/CollectionDetailPage').then((m) => ({ default: m.CollectionDetailPage })));
const ProductDetailsPage = lazy(() => import('../pages/ProductDetailsPage').then((m) => ({ default: m.ProductDetailsPage })));
const ComparePage = lazy(() => import('../pages/ComparePage').then((m) => ({ default: m.ComparePage })));
const WatchFinderPage = lazy(() => import('../pages/WatchFinderPage').then((m) => ({ default: m.WatchFinderPage })));
const SizeGuidePage = lazy(() => import('../pages/SizeGuidePage').then((m) => ({ default: m.SizeGuidePage })));
const CraftsmanshipPage = lazy(() => import('../pages/CraftsmanshipPage').then((m) => ({ default: m.CraftsmanshipPage })));
const JournalPage = lazy(() => import('../pages/JournalPage').then((m) => ({ default: m.JournalPage })));
const JournalArticlePage = lazy(() => import('../pages/JournalArticlePage').then((m) => ({ default: m.JournalArticlePage })));
const AboutPage = lazy(() => import('../pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const WatchCarePage = lazy(() => import('../pages/WatchCarePage').then((m) => ({ default: m.WatchCarePage })));
const ContactPage = lazy(() => import('../pages/ContactPage').then((m) => ({ default: m.ContactPage })));
const FaqPage = lazy(() => import('../pages/FaqPage').then((m) => ({ default: m.FaqPage })));
const MenPage = lazy(() => import('../pages/CategoryPages').then((m) => ({ default: m.MenPage })));
const WomenPage = lazy(() => import('../pages/CategoryPages').then((m) => ({ default: m.WomenPage })));
const UnisexPage = lazy(() => import('../pages/CategoryPages').then((m) => ({ default: m.UnisexPage })));
const NewArrivalsPage = lazy(() => import('../pages/CategoryPages').then((m) => ({ default: m.NewArrivalsPage })));
const LimitedEditionPage = lazy(() => import('../pages/CategoryPages').then((m) => ({ default: m.LimitedEditionPage })));
const SearchPage = lazy(() => import('../pages/CategoryPages').then((m) => ({ default: m.SearchPage })));
const PrivacyPolicyPage = lazy(() => import('../pages/PolicyPages').then((m) => ({ default: m.PrivacyPolicyPage })));
const TermsPage = lazy(() => import('../pages/PolicyPages').then((m) => ({ default: m.TermsPage })));
const NotFoundPage = lazy(() => import('../pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })));

// Warm the storefront chunks once the browser is idle so navigation never waits on the network
const prefetchStorefront = () => {
  Promise.all([
    import('../pages/AboutPage'),
    import('../pages/CategoryPages'),
    import('../pages/CollectionDetailPage'),
    import('../pages/CollectionsPage'),
    import('../pages/ComparePage'),
    import('../pages/ContactPage'),
    import('../pages/CraftsmanshipPage'),
    import('../pages/FaqPage'),
    import('../pages/JournalArticlePage'),
    import('../pages/JournalPage'),
    import('../pages/NotFoundPage'),
    import('../pages/PolicyPages'),
    import('../pages/ProductDetailsPage'),
    import('../pages/ShopPage'),
    import('../pages/SizeGuidePage'),
    import('../pages/WatchCarePage'),
    import('../pages/WatchFinderPage'),
  ]).catch(() => undefined);
};

export const AppRoutes: React.FC = () => {
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
    if (w.requestIdleCallback) w.requestIdleCallback(prefetchStorefront, { timeout: 4000 });
    else setTimeout(prefetchStorefront, 2500);
  }, []);
  const { displayLocation, overlay } = usePageTransition();

  return (
    <div className="min-h-screen flex flex-col relative selection:bg-charcoal selection:text-pure bg-ivory">
      {/* Background Watch Aesthetics (Secondary ambient motion) */}
      <BackgroundWatchAesthetics />

      {/* Global Storefront Header */}
      <Navbar onOpenSearch={() => setSearchOpen(true)} />

      {/* Opening sequence + route curtain */}
      <Preloader />
      {overlay}

      {/* Main Content with Unique Watch Route Transitions */}
      <div className="flex-1 flex flex-col relative z-10">
        <PageStage key={displayLocation.pathname} pathname={displayLocation.pathname}>
          <Suspense fallback={<div className="flex-1 min-h-[60vh]" />}>
          <Routes location={displayLocation}>
            {/* Customer Storefront Routes */}
            <Route path="/" element={<HomePage />} />
            <Route path="/shop" element={<ShopPage />} />
            <Route path="/collections" element={<CollectionsPage />} />
            <Route path="/collections/:slug" element={<CollectionDetailPage />} />
            <Route path="/men" element={<MenPage />} />
            <Route path="/women" element={<WomenPage />} />
            <Route path="/unisex" element={<UnisexPage />} />
            <Route path="/new-arrivals" element={<NewArrivalsPage />} />
            <Route path="/limited-edition" element={<LimitedEditionPage />} />
            <Route path="/watch/:slug" element={<ProductDetailsPage />} />
            <Route path="/compare" element={<ComparePage />} />
            <Route path="/watch-finder" element={<WatchFinderPage />} />
            <Route path="/craftsmanship" element={<CraftsmanshipPage />} />
            <Route path="/journal" element={<JournalPage />} />
            <Route path="/journal/:slug" element={<JournalArticlePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/size-guide" element={<SizeGuidePage />} />
            <Route path="/watch-care" element={<WatchCarePage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/faq" element={<FaqPage />} />
            <Route path="/search" element={<SearchPage />} />

            {/* Policies */}
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="/terms" element={<TermsPage />} />

            {/* 404 Custom Not Found */}
            <Route path="/404" element={<NotFoundPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
          </Suspense>
        </PageStage>
      </div>

      {/* Global Storefront Footer */}
      <Footer />

      {/* Live Search Modal */}
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
};

export default AppRoutes;
