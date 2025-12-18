
import { motion } from 'framer-motion';
import './HeroSection.css';
import profilePic from '../assets/lucas-profile.jpg'; 

const HeroSection = () => {
  return (
    <section className="hero-container">
      <div className="hero-content">
        
        
        <motion.div 
          className="image-wrapper"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <img src={profilePic} alt="Lucas Gabriel" className="profile-pic" />
        </motion.div>

        <motion.div 
          className="text-content"
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
        > <div className="name-card">
          <h1 className="hero-name">LUCAS GABRIEL</h1>
          <hr />
          <h2 className="hero-title">Technology Trainee</h2>
          
            
            <p>
              Em transição de mecânico de máquinas para
            </p>
            <p>
              "mecânico de software"
            </p>
          </div>
          
          <p className="hero-location">
            📍 Web Developer de Gravataí/RS
          </p>
        </motion.div>

      </div>
      
      <motion.div 
        className="scroll-indicator"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
      >
        ⌄
      </motion.div>
    </section>
  );
};

export default HeroSection;