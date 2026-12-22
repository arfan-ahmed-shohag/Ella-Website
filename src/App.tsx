/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'motion/react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';
import { PageTransition } from './components/PageTransition';
import { SITE_CONFIG } from './config/siteConfig';
import { HomePage } from './pages/HomePage';
import { MembershipPage } from './pages/MembershipPage';
import { PhysicianPage } from './pages/PhysicianPage';
import { ContactPage } from './pages/ContactPage';
import { LookSeePage } from './pages/LookSeePage';
import { AllServicesPage, FaqsPage, LegalPlaceholderPage } from './pages/ProvisionalPage';
import { ServiceDetailBySlug, ServiceDetailRoute } from './pages/ServiceDetailPage';
import { DETAIL_SERVICES, getServiceBySlug } from './data/services';

const STATIC_PATHS = new Set<string>([
  ...Object.values(SITE_CONFIG.routes),
  ...DETAIL_SERVICES.map((s) => s.to),
]);

/**
 * Redirects are resolved here, before <AnimatePresence>: a <Navigate> rendered
 * inside the animated page wrapper leaves the exiting page stuck mid-fade.
 */
function resolveRedirect(pathname: string): string | null {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  if (STATIC_PATHS.has(path)) return path === pathname ? null : path;

  const match = path.match(/^\/services\/([^/]+)$/);
  if (match) {
    const service = getServiceBySlug(match[1]);
    return service ? service.to : SITE_CONFIG.routes.services;
  }
  return SITE_CONFIG.routes.home;
}

function AnimatedRoutes() {
  const location = useLocation();
  const redirectTo = resolveRedirect(location.pathname);

  const handleExitComplete = () => {
    if (!location.hash) {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  };

  if (redirectTo) {
    return <Navigate to={{ pathname: redirectTo, hash: location.hash }} replace />;
  }

  return (
    <AnimatePresence mode="wait" onExitComplete={handleExitComplete}>
      <PageTransition
        key={location.pathname}
        isHomepage={location.pathname === SITE_CONFIG.routes.home}
      >
        <Routes location={location}>
          <Route path={SITE_CONFIG.routes.home} element={<HomePage />} />
          <Route path={SITE_CONFIG.routes.membership} element={<MembershipPage />} />
          <Route path={SITE_CONFIG.routes.physician} element={<PhysicianPage />} />
          <Route path={SITE_CONFIG.routes.contact} element={<ContactPage />} />
          <Route path={SITE_CONFIG.routes.lookSee} element={<LookSeePage />} />

          {/* Services: detail pages are generated from src/data/services.json */}
          <Route path={SITE_CONFIG.routes.services} element={<AllServicesPage />} />
          {DETAIL_SERVICES.filter((s) => s.to !== `/services/${s.slug}`).map((s) => (
            <Route key={s.slug} path={s.to} element={<ServiceDetailBySlug slug={s.slug} />} />
          ))}
          <Route path="/services/:slug" element={<ServiceDetailRoute />} />

          <Route path={SITE_CONFIG.routes.faqs} element={<FaqsPage />} />
          <Route
            path={SITE_CONFIG.routes.privacyPolicy}
            element={<LegalPlaceholderPage type="privacy" />}
          />
          <Route
            path={SITE_CONFIG.routes.termsOfUse}
            element={<LegalPlaceholderPage type="terms" />}
          />

          {/* Fallback to Homepage for any unknown route */}
          <Route path="*" element={<Navigate to={SITE_CONFIG.routes.home} replace />} />
        </Routes>
      </PageTransition>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollToTop />
        <div className="flex min-h-screen flex-col bg-bg-main text-body-text">
          <Header />
          <main className="flex-1 min-h-[85vh]">
            <AnimatedRoutes />
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
}
