import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import FeaturedPropertiesSection from './components/FeaturedPropertiesSection';
import ProjectStagesSection from './components/ProjectStagesSection';
import ServicesSection from './components/ServicesSection';
import WhyInsyraaSection from './components/WhyInsyraaSection';
import GallerySection from './components/GallerySection';
import SiteVisitSection from './components/SiteVisitSection';
import ContactSection from './components/ContactSection';
import PropertyDetailPage from './components/PropertyDetailPage';
import Footer from './components/Footer';
import WhatsAppFloat from './components/WhatsAppFloat';
import { PROPERTIES } from './data/insyraaData';

function getPropertyIdFromHash() {
  const hash = window.location.hash || '';
  if (hash.startsWith('#property/')) {
    const id = hash.replace('#property/', '').trim();
    if (PROPERTIES.some((p) => p.id === id)) return id;
  }
  return null;
}

export default function App() {
  const [activePropertyId, setActivePropertyId] = useState(getPropertyIdFromHash);
  const [visitPropertyId, setVisitPropertyId] = useState('');
  const [enquiryPropertyTitle, setEnquiryPropertyTitle] = useState('');
  const [enquiryPrefillNote, setEnquiryPrefillNote] = useState('');

  useEffect(() => {
    const onHashChange = () => {
      setActivePropertyId(getPropertyIdFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const activeProperty =
    PROPERTIES.find((p) => p.id === activePropertyId) || null;

  const scrollToTarget = (selector) => {
    setTimeout(() => {
      const el = document.querySelector(selector);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  };

  const handleJumpSection = (selector) => {
    if (activePropertyId) {
      setActivePropertyId(null);
      window.history.pushState(null, '', selector);
      scrollToTarget(selector);
    } else {
      window.history.pushState(null, '', selector);
      scrollToTarget(selector);
    }
  };

  const handleNavigateHome = () => {
    setActivePropertyId(null);
    window.history.pushState(null, '', '#top');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectProperty = (propertyId) => {
    setActivePropertyId(propertyId);
    window.history.pushState(null, '', `#property/${propertyId}`);
  };

  const handleScheduleVisitForProperty = (propertyId) => {
    setVisitPropertyId(propertyId);
    setActivePropertyId(null);
    window.history.pushState(null, '', '#site-visit');
    scrollToTarget('#site-visit');
  };

  const handleEnquireForProperty = (propertyTitle) => {
    setEnquiryPropertyTitle(propertyTitle);
    setEnquiryPrefillNote(
      `I would like to request sample floor-plate details and availability guidance for ${propertyTitle}.`
    );
    setActivePropertyId(null);
    window.history.pushState(null, '', '#contact');
    scrollToTarget('#contact');
  };

  const handleInquireService = (serviceTitle) => {
    setEnquiryPrefillNote(
      `I am interested in consulting with INSYRAA regarding "${serviceTitle}".`
    );
    handleJumpSection('#contact');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F6F0] text-[#171717]">
      <Navbar
        isDetailPage={Boolean(activeProperty)}
        onNavigateHome={handleNavigateHome}
        onJumpSection={handleJumpSection}
      />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          {activeProperty ? (
            <PropertyDetailPage
              key={activeProperty.id}
              property={activeProperty}
              onBack={handleNavigateHome}
              onScheduleVisit={handleScheduleVisitForProperty}
              onEnquireProperty={handleEnquireForProperty}
            />
          ) : (
            <motion.div
              key="home-landing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
            >
              <HeroSection
                onExploreProperties={() => handleJumpSection('#properties')}
                onScheduleVisit={() => handleJumpSection('#site-visit')}
              />

              <AboutSection
                onExploreServices={() => handleJumpSection('#services')}
              />

              <FeaturedPropertiesSection
                onSelectProperty={handleSelectProperty}
              />

              <ProjectStagesSection
                onSelectProperty={handleSelectProperty}
              />

              <ServicesSection onInquireService={handleInquireService} />

              <WhyInsyraaSection />

              <GallerySection />

              <SiteVisitSection preselectedPropertyId={visitPropertyId} />

              <ContactSection
                preselectedPropertyTitle={enquiryPropertyTitle}
                prefilledNote={enquiryPrefillNote}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer
        onJumpSection={handleJumpSection}
        onSelectProperty={handleSelectProperty}
      />
      <WhatsAppFloat />
    </div>
  );
}
