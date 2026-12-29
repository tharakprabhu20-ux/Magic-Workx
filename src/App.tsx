import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { AboutSection } from './components/AboutSection';
import { ConceptGallery } from './components/ConceptGallery';
import { ProcessSection } from './components/ProcessSection';
import { ParallaxBand } from './components/ParallaxBand';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export function App() {
  const [selectedService, setSelectedService] = useState<string>('');

  const handleSelectService = (title: string) => {
    setSelectedService(title);
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F6F1EA] text-[#2B1622]">
        <Navbar />
        <main>
          <Hero />
          <ServicesSection onSelectService={handleSelectService} />
          <AboutSection />
          <ConceptGallery />
          <ProcessSection />
          <ParallaxBand />
          <ContactSection
            selectedService={selectedService}
            onServiceChange={setSelectedService}
          />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
