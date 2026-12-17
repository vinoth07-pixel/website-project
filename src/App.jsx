import React, { useRef, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import IndustriesSection from './components/IndustriesSection';
import ServicesSection from './components/ServicesSection';
import PortfolioSection from './components/PortfolioSection';
import ProjectModal from './components/ProjectModal';
import WhyChooseUsSection from './components/WhyChooseUsSection';
import TestimonialsSection from './components/TestimonialsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import WhatsAppFloat from './components/WhatsAppFloat';
import { useScrollReveal } from './hooks/useScrollReveal';

export default function App() {
  useScrollReveal();

  const contactRef = useRef(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const [preselectedType, setPreselectedType] = useState('');
  const [prefilledNote, setPrefilledNote] = useState('');

  const scrollToSection = (selector) => {
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scrollToContactAndFocus = () => {
    scrollToSection('#contact');
    setTimeout(() => {
      const nameInput = document.getElementById('contact-name');
      if (nameInput) nameInput.focus({ preventScroll: true });
    }, 550);
  };

  const handleSelectIndustry = (websiteType) => {
    setPreselectedType(websiteType);
    setPrefilledNote(
      `We are looking to build a modern, high-converting ${websiteType} website with WhatsApp enquiry integration and mobile-first UX.`
    );
    scrollToContactAndFocus();
  };

  const handleInquireService = (serviceTitle) => {
    setPrefilledNote(
      `Interested in ${serviceTitle}. Please share estimated timeline, process, and pricing options for our business.`
    );
    scrollToContactAndFocus();
  };

  const handleRequestSimilarProject = (websiteType) => {
    const projectTitle = selectedProject?.title || 'featured showcase';
    setSelectedProject(null);
    setPreselectedType(websiteType);
    setPrefilledNote(
      `We would like a custom website inspired by your "${projectTitle}" case study for our organization.`
    );
    scrollToContactAndFocus();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F4] text-[#0F1115]">
      <Navbar onOpenConsultation={scrollToContactAndFocus} />

      <main className="flex-1">
        <Hero
          onExploreServices={() => scrollToSection('#services')}
          onFreeConsultation={scrollToContactAndFocus}
        />

        <IndustriesSection onSelectIndustry={handleSelectIndustry} />

        <ServicesSection onInquireService={handleInquireService} />

        <PortfolioSection onViewProject={(project) => setSelectedProject(project)} />

        <WhyChooseUsSection onGetStarted={scrollToContactAndFocus} />

        <TestimonialsSection />

        <ContactSection
          formRef={contactRef}
          preselectedType={preselectedType}
          prefilledNote={prefilledNote}
        />
      </main>

      <Footer />
      <WhatsAppFloat />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onRequestSimilar={handleRequestSimilarProject}
      />
    </div>
  );
}
