import React, { useState } from 'react';
import { motion } from 'framer-motion';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import HobbiesSection from './components/HobbiesSection';
import Footer from './components/Footer';
import ContactModal from './components/ContactModal';

import './App.css';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.6, ease: "easeOut" } 
    }
  };

  const Section = ({ children }) => (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }} 
      variants={sectionVariants}
    >
      {children}
    </motion.div>
  );

  return (
    <div className="App">
      
      <div className="container">
      <Section>
        <HeroSection />
      </Section>
      <Section>
        <AboutSection />
      </Section>
      <Section>
        <SkillsSection />
      </Section>
      <Section>
        <HobbiesSection />
      </Section>

      <Footer onContactClick={handleOpenModal} />

      {isModalOpen && (
        <ContactModal onClose={handleCloseModal} />
      )}

      
      </div>

    </div>
  );
}

export default App;