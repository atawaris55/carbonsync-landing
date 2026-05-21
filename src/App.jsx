import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import ImpactStrip from './components/ImpactStrip';
import TrustedMarquee from './components/TrustedMarquee';
import HowItWorks from './components/HowItWorks';
import CorePillars from './components/CorePillars';
import ImpactBenefits from './components/ImpactBenefits';
import Analytics from './components/Analytics';
import Ecosystem from './components/Ecosystem';
import Dashboard from './components/Dashboard';
import Testimonials from './components/Testimonials';
import SustainabilityCta from './components/SustainabilityCta';
import Faq from './components/Faq';
import ContactCta from './components/ContactCta';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';

function App() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, href) => {
    if (href === '#') {
      e.preventDefault();
      return;
    }
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="font-body text-text-dark bg-beige-soft overflow-x-hidden">
      <Header isScrolled={isScrolled} handleNavClick={handleNavClick} />
      <Hero />
      <About />
      <ImpactStrip />
      <TrustedMarquee />
      <HowItWorks />
      <CorePillars />
      <ImpactBenefits />
      <Analytics />
      <Ecosystem />
      <Dashboard />
      <Testimonials />
      <SustainabilityCta />
      <Faq />
      <ContactCta />
      <Newsletter />
      <Footer />
    </div>
  );
}

export default App;
