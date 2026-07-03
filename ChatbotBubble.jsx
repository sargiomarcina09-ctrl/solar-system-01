import { useEffect, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import FeatureGrid from './components/FeatureGrid.jsx';
import SavingsCalculator from './components/SavingsCalculator.jsx';
import Services from './components/Services.jsx';
import ProductShowcase from './components/ProductShowcase.jsx';
import ProcessTimeline from './components/ProcessTimeline.jsx';
import Portfolio from './components/Portfolio.jsx';
import Testimonials from './components/Testimonials.jsx';
import Certifications from './components/Certifications.jsx';
import BeforeAfter from './components/BeforeAfter.jsx';
import BenefitsInfographic from './components/BenefitsInfographic.jsx';
import FAQ from './components/FAQ.jsx';
import LeadCapture from './components/LeadCapture.jsx';
import Footer from './components/Footer.jsx';
import FloatingActions from './components/FloatingActions.jsx';
import ChatbotBubble from './components/ChatbotBubble.jsx';

export default function App() {
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  return (
    <div className="min-h-screen bg-white text-navy-950 antialiased dark:bg-navy-950 dark:text-white">
      <Navbar darkMode={darkMode} onToggleDark={() => setDarkMode((value) => !value)} />
      <main>
        <Hero />
        <FeatureGrid />
        <SavingsCalculator />
        <Services />
        <ProductShowcase />
        <ProcessTimeline />
        <Portfolio />
        <BeforeAfter />
        <BenefitsInfographic />
        <Testimonials />
        <Certifications />
        <FAQ />
        <LeadCapture />
      </main>
      <Footer />
      <FloatingActions />
      <ChatbotBubble />
    </div>
  );
}
