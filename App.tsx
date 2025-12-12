import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import HeroV2 from './components/HeroV2';
import HeroV3 from './components/HeroV3';
import HeroV4 from './components/HeroV4';
import HeroV5 from './components/HeroV5';
import HeroV6 from './components/HeroV6';
import SectionDecision from './components/SectionDecision';
import SectionCreative from './components/SectionCreative';
import SectionAvatar from './components/SectionAvatar';
import SectionGrowth from './components/SectionGrowth';
import SectionInfluencer from './components/SectionInfluencer';
import SectionContact from './components/SectionContact';
import Footer from './components/Footer';
import ContactModal from './components/ContactModal';

const App: React.FC = () => {
  const [isContactOpen, setIsContactOpen] = useState(false);

  const openContact = () => setIsContactOpen(true);
  const closeContact = () => setIsContactOpen(false);

  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 selection:bg-blue-500 selection:text-white font-inter">
      <Navbar onContactClick={openContact} />
      <main className="relative z-10">
        <Hero onContactClick={openContact} />
        
        {/* New Hero Versions for Preview */}
        <HeroV2 />
        <HeroV3 />
        <HeroV4 />
        <HeroV5 />
        <HeroV6 />
        
        <div id="decision" className="relative z-20">
          <SectionDecision />
        </div>
        <div id="creative" className="relative z-20">
          <SectionCreative />
        </div>
        <div id="avatar" className="relative z-20">
          <SectionAvatar />
        </div>
        <div id="growth" className="relative z-20">
          <SectionGrowth />
        </div>
        <div id="influencer" className="relative z-20">
          <SectionInfluencer />
        </div>
        <div id="contact" className="relative z-20">
          <SectionContact />
        </div>
      </main>
      <Footer />
      <ContactModal isOpen={isContactOpen} onClose={closeContact} />
    </div>
  );
};

export default App;