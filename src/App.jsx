import React, { useEffect } from 'react';
import { Routes, Route, useLocation, Outlet } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { AppProvider } from './context/AppContext';
import SiteHeader from './components/shared/SiteHeader';
import SiteFooter from './components/shared/SiteFooter';
import MobileBottomNav from './components/shared/MobileBottomNav';

import HomePage from './pages/HomePage';
import PropertiesPage from './pages/PropertiesPage';
import PropertyDetailPage from './pages/PropertyDetailPage';
import ProjectsPage from './pages/ProjectsPage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import { LocationsIndexPage, LocationDetailPage } from './pages/LocationsPage';
import ComparePage from './pages/ComparePage';
import EmiCalculatorPage from './pages/EmiCalculatorPage';
import {
  AboutPage,
  ProcessPage,
  GalleryPage,
  ContactPage,
  BookSiteVisitPage,
  LegalPage,
  NotFoundPage,
} from './pages/StaticPages';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

function PublicLayout() {
  return (
    <div className="public-shell min-h-screen flex flex-col bg-[#F8F6F0] text-[#171717]">
      <SiteHeader />
      <main className="flex-1">
        <Outlet />
      </main>
      <SiteFooter />
      <MobileBottomNav />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AppProvider>
        <ScrollToTop />
        <Routes>
          {/* Public Showroom Routes */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/properties" element={<PropertiesPage />} />
            <Route path="/properties/:slug" element={<PropertyDetailPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/projects/:slug" element={<ProjectDetailPage />} />
            <Route path="/locations" element={<LocationsIndexPage />} />
            <Route path="/locations/:slug" element={<LocationDetailPage />} />

            {/* Dedicated Category Catalogue Routes */}
            <Route
              path="/residential"
              element={
                <PropertiesPage
                  pageTitle="Residential Properties"
                  pageSubtitle="Sample residential apartments and courtyard villa concepts."
                />
              }
            />
            <Route
              path="/apartments"
              element={
                <PropertiesPage
                  presetCategory="Apartments"
                  pageTitle="Apartments & Residences"
                  pageSubtitle="Sample sky-garden apartments and double-height penthouse concepts."
                />
              }
            />
            <Route
              path="/villas"
              element={
                <PropertiesPage
                  presetCategory="Villas"
                  pageTitle="Courtyard Villas"
                  pageSubtitle="Sample low-density detached courtyard villa concepts."
                />
              }
            />
            <Route
              path="/commercial"
              element={
                <PropertiesPage
                  presetCategory="Commercial"
                  pageTitle="Commercial Properties"
                  pageSubtitle="Sample Grade-A corporate floor plates and plaza developments."
                />
              }
            />
            <Route
              path="/plots"
              element={
                <PropertiesPage
                  presetCategory="Residential Plots"
                  pageTitle="Land & Residential Plots"
                  pageSubtitle="Verified plotted developments and land parcels when available."
                />
              }
            />
            <Route
              path="/upcoming-projects"
              element={
                <ProjectsPage
                  upcomingOnly
                  pageTitle="Upcoming & Proposed Developments"
                  pageSubtitle="Preview upcoming and proposed architectural concepts."
                />
              }
            />

            <Route path="/about" element={<AboutPage />} />
            <Route path="/process" element={<ProcessPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/compare" element={<ComparePage />} />
            <Route path="/emi-calculator" element={<EmiCalculatorPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/book-site-visit" element={<BookSiteVisitPage />} />
            <Route path="/privacy" element={<LegalPage kind="privacy" />} />
            <Route path="/terms" element={<LegalPage kind="terms" />} />
            <Route path="/disclaimer" element={<LegalPage kind="disclaimer" />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </AppProvider>
    </MotionConfig>
  );
}
