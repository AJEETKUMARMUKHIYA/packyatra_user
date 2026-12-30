// src/App.jsx
import React, { useState, useEffect, Suspense } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from "react-router-dom";

import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import FloatingContactIcons from "./components/FloatingContactIcons.jsx";
import GlobalChatbot from "./components/GlobalChatbot.jsx";
import ScrollToTop from "./components/ScrollToTop.jsx";
import UrlMasking from "./components/UrlMasking.jsx";
import RouteErrorBoundary from "./components/RouteErrorBoundary.jsx";
import Home from "./pages/Home.jsx";
import ProtectedRoute from "./pages/ProtectedRoute.jsx";
import RequireAuth from "./components/RequireAuth.jsx";
import { lazyWithRetry } from "./utils/lazyWithRetry.js";
import "./App.css";
import "./styles/Home.css";

// Lazy-loaded secondary, booking, admin, and route landing pages with retry recovery
const RouteSlugDispatcher = lazyWithRetry(() =>
  import("./components/RouteDispatcher.jsx").then((m) => ({ default: m.RouteSlugDispatcher }))
);
const CorridorNestedDispatcher = lazyWithRetry(() =>
  import("./components/RouteDispatcher.jsx").then((m) => ({ default: m.CorridorNestedDispatcher }))
);
const Modal = lazyWithRetry(() => import("./pages/Model.jsx"));
const BookingPage = lazyWithRetry(() => import("./pages/BookingPage.jsx"));
const PaymentSummary = lazyWithRetry(() => import("./pages/PaymentSummary.jsx"));
const PaymentGateway = lazyWithRetry(() => import("./pages/PaymentGateway.jsx"));
const PaymentCallback = lazyWithRetry(() => import("./pages/PaymentCallback.jsx"));
const Step5_Confirmation = lazyWithRetry(() => import("./pages/Step5_Confirmation.jsx"));
const About = lazyWithRetry(() => import("./pages/About.jsx"));
const Contact = lazyWithRetry(() => import("./pages/Contact.jsx"));
const FAQ = lazyWithRetry(() => import("./pages/FAQ.jsx"));
const TermsAndConditions = lazyWithRetry(() => import("./pages/TermsAndConditions.jsx"));
const RefundPolicy = lazyWithRetry(() => import("./pages/Refaundpolicy.jsx"));
const PravacyPolicies = lazyWithRetry(() => import("./pages/Privacypolicy.jsx"));
const Sitemap = lazyWithRetry(() => import("./pages/Sitemap.jsx"));
const WithinCityPage = lazyWithRetry(() => import("./pages/WithinCityPage.jsx"));
const HyderabadToBangalorePage = lazyWithRetry(() => import("./pages/HyderabadToBangalorePage.jsx"));
const PatnaToBangalorePage = lazyWithRetry(() => import("./pages/PatnaToBangalorePage.jsx"));
const UserProfile = lazyWithRetry(() => import("./components/UserProfile"));
const HomeAdmin = lazyWithRetry(() => import("./pages/HomeAdmin.jsx"));
const ProgrammaticSeoPage = lazyWithRetry(() => import("./pages/ProgrammaticSeoPage.jsx"));
const SeoArchitecturePage = lazyWithRetry(() => import("./pages/SeoArchitecturePage.jsx"));
const NotFound = lazyWithRetry(() => import("./pages/NotFound.jsx"));

const SsrStyleCleanup = () => {
  useEffect(() => {
    const rafId = window.requestAnimationFrame(() => {
      const ssrStyle = document.getElementById("py-ssr-style");
      if (ssrStyle) ssrStyle.remove();
    });
    return () => window.cancelAnimationFrame(rafId);
  }, []);
  return null;
};

const MainRoutesWithBoundary = ({ onLoginStatusChange }) => {
  const location = useLocation();
  return (
    <RouteErrorBoundary resetKey={location.pathname}>
      <Suspense fallback={<div style={{ minHeight: "100vh", background: "#f8fafc" }} aria-busy="true" />}>
        <SsrStyleCleanup />
        <Routes>
          {/* Home */}
          <Route path="/" element={<Home onLoginStatusChange={onLoginStatusChange} />} />

          {/* Only This Route Is Protected */}
          <Route
            path="/ticket-booking"
            element={
              <ProtectedRoute>
                <HomeAdmin />
              </ProtectedRoute>
            }
          />

          {/* Internal User Routes (redirect to home if opened without login) */}
          <Route
            path="/price-summary"
            element={
              <RequireAuth>
                <Modal onLoginStatusChange={onLoginStatusChange} />
              </RequireAuth>
            }
          />
          <Route
            path="/booking"
            element={
              <RequireAuth>
                <BookingPage />
              </RequireAuth>
            }
          />
          <Route
            path="/payment-summary"
            element={
              <RequireAuth>
                <PaymentSummary />
              </RequireAuth>
            }
          />
          <Route
            path="/payment-gateway"
            element={
              <RequireAuth allowPendingPayment>
                <PaymentGateway />
              </RequireAuth>
            }
          />
          <Route
            path="/profile"
            element={
              <RequireAuth>
                <UserProfile />
              </RequireAuth>
            }
          />
          <Route
            path="/bookings"
            element={
              <RequireAuth>
                <UserProfile />
              </RequireAuth>
            }
          />
          {/* PhonePe Callback */}
          <Route
            path="/payment/callback"
            element={
              <RequireAuth allowPendingPayment>
                <PaymentCallback />
              </RequireAuth>
            }
          />

          {/* Final Confirmation */}
          <Route
            path="/booking/step5_confirmation"
            element={
              <RequireAuth>
                <Step5_Confirmation />
              </RequireAuth>
            }
          />

          {/* Static Pages */}
          <Route path="/about" element={<About />} />
          <Route path="/about-us" element={<Navigate to="/about" replace />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/contact-us" element={<Navigate to="/contact" replace />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
          <Route path="/refund-policy" element={<RefundPolicy />} />
          <Route path="/privacy-policy" element={<PravacyPolicies />} />
          <Route path="/sitemap" element={<Sitemap />} />
          <Route path="/seo-architecture" element={<SeoArchitecturePage />} />

          {/* Dedicated Service SEO Pages */}
          <Route path="/household-shifting" element={<ProgrammaticSeoPage forcedSlug="household-shifting" />} />
          <Route path="/local-shifting" element={<ProgrammaticSeoPage forcedSlug="local-shifting" />} />
          <Route path="/domestic-relocation" element={<ProgrammaticSeoPage forcedSlug="domestic-relocation" />} />
          <Route path="/office-relocation" element={<ProgrammaticSeoPage forcedSlug="office-relocation" />} />
          <Route path="/bike-transport" element={<ProgrammaticSeoPage forcedSlug="bike-transport" />} />
          <Route path="/car-transport" element={<ProgrammaticSeoPage forcedSlug="car-transport" />} />
          <Route path="/car-shifting" element={<ProgrammaticSeoPage forcedSlug="car-shifting" />} />
          <Route path="/packing-and-moving" element={<ProgrammaticSeoPage forcedSlug="packing-and-moving" />} />
          <Route path="/storage-warehouse" element={<ProgrammaticSeoPage forcedSlug="storage-warehouse" />} />
          <Route path="/loading-and-unloading" element={<ProgrammaticSeoPage forcedSlug="loading-and-unloading" />} />
          <Route path="/packers-and-movers-bangalore-charges" element={<ProgrammaticSeoPage forcedSlug="packers-and-movers-bangalore-charges" />} />
          <Route path="/packers-and-movers-charges-india" element={<ProgrammaticSeoPage forcedSlug="packers-and-movers-charges-india" />} />
          <Route path="/pg-hostel-shifting-bangalore" element={<ProgrammaticSeoPage forcedSlug="pg-hostel-shifting-bangalore" />} />
          <Route path="/mini-truck-shifting-bangalore" element={<ProgrammaticSeoPage forcedSlug="mini-truck-shifting-bangalore" />} />
          <Route path="/iba-approved-packers-and-movers-bangalore" element={<ProgrammaticSeoPage forcedSlug="iba-approved-packers-and-movers-bangalore" />} />

          {/* Within City Bangalore Hub & Locality Pages */}
          <Route
            path="/within-city"
            element={<WithinCityPage onLoginStatusChange={onLoginStatusChange} />}
          />
          <Route
            path="/within-city/:localitySlug"
            element={<WithinCityPage onLoginStatusChange={onLoginStatusChange} />}
          />

          {/* Hyderabad Locations to Bangalore Hub & Locality Pages */}
          <Route
            path="/hyderabad-to-bangalore"
            element={<HyderabadToBangalorePage onLoginStatusChange={onLoginStatusChange} />}
          />
          <Route
            path="/hyderabad-to-bangalore/:locationSlug"
            element={<HyderabadToBangalorePage onLoginStatusChange={onLoginStatusChange} />}
          />

          {/* Patna Locations to Bangalore Hub & Locality Pages */}
          <Route
            path="/patna-to-bangalore"
            element={<PatnaToBangalorePage onLoginStatusChange={onLoginStatusChange} />}
          />
          <Route
            path="/patna-to-bangalore/:locationSlug"
            element={<PatnaToBangalorePage onLoginStatusChange={onLoginStatusChange} />}
          />

          {/* Nested Origin-to-Bangalore Corridor Pages */}
          <Route
            path="/:routeSlug/:locationSlug"
            element={<CorridorNestedDispatcher onLoginStatusChange={onLoginStatusChange} />}
          />

          {/* Intercity, Hyderabad, Patna & 10-Corridor Slug Routes */}
          <Route
            path="/:routeSlug"
            element={<RouteSlugDispatcher onLoginStatusChange={onLoginStatusChange} />}
          />

          {/* Fallback 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </RouteErrorBoundary>
  );
};

const App = () => {
  const [, setIsLoggedIn] = useState(
    !!localStorage.getItem("userID")
  );

  const handleLoginStatusChange = (status) => {
    setIsLoggedIn(status);
  };

  return (
    <Router>
      <ScrollToTop />
      <UrlMasking />
      <div className="page-container">
        {/* Header always visible */}
        <Header onLoginStatusChange={handleLoginStatusChange} />

        {/* Main Content */}
        <main className="main-content">
          <MainRoutesWithBoundary onLoginStatusChange={handleLoginStatusChange} />
        </main>

        {/* Footer always visible */}
        <Footer />

        {/* Global Floating Call, WhatsApp & Chatbot Widgets */}
        <FloatingContactIcons />
        <GlobalChatbot />
      </div>
    </Router>
  );
};

export default App;
