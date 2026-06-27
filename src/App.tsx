import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutUs from './components/AboutUs';
import CsrSection from './components/CsrSection';
import ServicesSection from './components/ServicesSection';
import DistrictProfile from './components/DistrictProfile';
import PresidentMessage from './components/PresidentMessage';
import JourneySection from './components/JourneySection';
import Contributors from './components/Contributors';
import GallerySection from './components/GallerySection';
import Footer from './components/Footer';
import ThoothukudiDetailsPage from './components/ThoothukudiDetailsPage';

export default function App() {
  const [language, setLanguage] = useState<'en' | 'ta'>('en');
  const [activeSection, setActiveSection] = useState<string>('home');
  const [currentPage, setCurrentPage] = useState<'home' | 'about'>('home');

  // Handle smooth scroll navigation
  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    
    if (sectionId === 'about') {
      setCurrentPage('about');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    
    const wasOnAboutPage = currentPage === 'about';
    setCurrentPage('home');
    
    if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    
    let elementId = sectionId;
    if (sectionId === 'join') {
      elementId = 'csr'; // Join Us maps to CSR guidelines section
    } else if (sectionId === 'projects') {
      elementId = 'journey'; // Projects maps to our Journey milestones
    }

    const scrollToTarget = () => {
      const element = document.getElementById(elementId);
      if (element) {
        // Offset scrolling slightly to account for the sticky header
        const headerOffset = 110; 
        const elementPosition = element.getBoundingClientRect().top + window.scrollY;
        const offsetPosition = elementPosition - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    };

    if (wasOnAboutPage) {
      // Delay slightly to let the home elements mount in the DOM
      setTimeout(scrollToTarget, 100);
    } else {
      scrollToTarget();
    }
  };

  // Scroll spy to update the active nav link automatically as user scrolls
  useEffect(() => {
    const handleScroll = () => {
      if (currentPage !== 'home') {
        return;
      }
      const scrollPosition = window.scrollY + 180;

      // Define section thresholds
      const sections = [
        { id: 'home', top: 0 },
        { id: 'about', element: document.getElementById('about') },
        { id: 'join', element: document.getElementById('csr') },
        { id: 'projects', element: document.getElementById('journey') },
        { id: 'contributors', element: document.getElementById('contributors') },
        { id: 'gallery', element: document.getElementById('gallery') },
        { id: 'contact', element: document.getElementById('contact') },
      ];

      for (let i = sections.length - 1; i >= 0; i--) {
        const sec = sections[i];
        if (sec.id === 'home' && scrollPosition < 300) {
          setActiveSection('home');
          break;
        }
        if (sec.element) {
          const top = sec.element.offsetTop;
          if (scrollPosition >= top) {
            setActiveSection(sec.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentPage]);

  return (
    <div id="app-root" className="min-h-screen bg-slate-50 font-sans text-slate-800 antialiased selection:bg-brand-primary/20 selection:text-brand-primary">
      
      {/* Floating Bilingual Banner (Sticky alert for quick context) */}
      <div className="bg-amber-50 border-b border-amber-100 py-1.5 px-4 text-center">
        <p className="text-[10px] sm:text-xs font-semibold text-amber-900 leading-none">
          {language === 'en' ? (
            <>
              💡 <span className="font-extrabold uppercase bg-amber-200/60 px-1 py-0.25 rounded">New Release</span>: You can toggle language to <strong>Tamil</strong> instantly using the top-right button.
            </>
          ) : (
            <>
              💡 <span className="font-extrabold uppercase bg-amber-200/60 px-1 py-0.25 rounded">புதிய பதிப்பு</span>: முகப்புப் பக்கத்தின் மேல் வலதுபுறத்தில் உள்ள பொத்தானைப் பயன்படுத்தி உடனே <strong>தமிழ்</strong> மொழிக்கு மாற்றலாம்.
            </>
          )}
        </p>
      </div>

      {/* Navigation bar */}
      <Navbar
        currentLanguage={language}
        setLanguage={setLanguage}
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        onNavigate={handleNavigate}
      />

      {/* Main Container */}
      {currentPage === 'about' ? (
        <ThoothukudiDetailsPage 
          currentLanguage={language} 
          onBack={() => handleNavigate('home')} 
        />
      ) : (
        <main className="w-full">
          {/* Hero Banner Section */}
          <Hero 
            currentLanguage={language} 
            onNavigate={handleNavigate} 
          />

          {/* About Section */}
          <AboutUs 
            currentLanguage={language} 
          />

          {/* CSR Regulations Section */}
          <CsrSection 
            currentLanguage={language} 
          />

          {/* Services & Humanist Quote Section */}
          <ServicesSection 
            currentLanguage={language} 
          />

          {/* District Profile / Interactive Map Section */}
          <DistrictProfile 
            currentLanguage={language} 
          />

          {/* President Message & Team Committee Cards */}
          <PresidentMessage 
            currentLanguage={language} 
          />

          {/* Journey So Far Progress Counter */}
          <JourneySection 
            currentLanguage={language} 
          />

          {/* Corporate Contributors Logs */}
          <Contributors 
            currentLanguage={language} 
          />

          {/* Photo Gallery Grid */}
          <GallerySection 
            currentLanguage={language} 
          />
        </main>
      )}

      {/* Footer and District Links */}
      <Footer 
        currentLanguage={language} 
      />
      
    </div>
  );
}
