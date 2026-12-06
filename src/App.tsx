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
import { SecondOpinionsPage } from './pages/SecondOpinionsPage';
import { ContactPage } from './pages/ContactPage';
import { LookSeePage } from './pages/LookSeePage';
import {
  AllServicesPage,
  WeightHormonePage,
  HouseCallsHospitalPage,
  FaqsPage,
  LegalPlaceholderPage,
} from './pages/ProvisionalPage';

function AnimatedRoutes() {
  const location = useLocation();

  const handleExitComplete = () => {
    if (!location.hash) {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  };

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
          <Route path={SITE_CONFIG.routes.secondOpinions} element={<SecondOpinionsPage />} />
          <Route path={SITE_CONFIG.routes.contact} element={<ContactPage />} />
          <Route path={SITE_CONFIG.routes.lookSee} element={<LookSeePage />} />

          {/* Provisional & Pending Destinations */}
          <Route path={SITE_CONFIG.routes.services} element={<AllServicesPage />} />
          <Route path={SITE_CONFIG.routes.weightHormone} element={<WeightHormonePage />} />
          <Route
            path={SITE_CONFIG.routes.houseCallsHospital}
            element={<HouseCallsHospitalPage />}
          />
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
