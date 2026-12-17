import React, { useEffect } from 'react';
import LuxuryAnimations from './components/LuxuryAnimations';
import Preloader from './components/Preloader';
import HeroSection from './components/HeroSection';
import SignatureScents from './components/SignatureScents';
import CollectionsSection from './components/CollectionsSection';
import PhilosophySection from './components/PhilosophySection';
import IconsSection from './components/IconsSection';
import FeaturesSection from './components/FeaturesSection';
import NewsletterSection from './components/NewsletterSection';
import FooterSection from './components/FooterSection';

function App() {
  useEffect(() => {
    const revealElements = document.querySelectorAll('.reveal');

    const handleScroll = () => {
      const windowHeight = window.innerHeight;
      revealElements.forEach((el) => {
        const elementTop = el.getBoundingClientRect().top;
        if (elementTop < windowHeight - 80) {
          el.classList.add('active');
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="app-wrapper">
      <LuxuryAnimations />
      <Preloader />
      <HeroSection />
      <SignatureScents />
      <CollectionsSection />
      <PhilosophySection />
      <IconsSection />
      <FeaturesSection />
      <NewsletterSection />
      <FooterSection />
    </div>
  );
}

export default App;