import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

// Layout Components
import Navbar from '../../../components/layout/Navbar';
import Footer from '../../../components/layout/Footer';

// Styles
import './Home.css';

// Page Sections (keep others)
import WelcomeMessage from './WelcomeMessage';
import AboutSection from './AboutSection';
import SubjectsSection from './SubjectsSection';
import SkillDevelopmentSection from './SkillDevelopmentSection';
import PrincipalMessage from './PrincipalMessage';
import FacilitiesSection from './FacilitiesSection';
import AchievementsSection from './AchievementsSection';
import AdmissionCTA from './AdmissionCTA';

/* ================= HERO SECTION (INSIDE SAME FILE) ================= */
const HeroSection = () => {
  const heroRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!heroRef.current) return;
    const { clientX, clientY } = e;
    const { offsetWidth, offsetHeight } = heroRef.current;

    const strength = 20;

    const x = (clientX / offsetWidth - 0.5) * strength;
    const y = (clientY / offsetHeight - 0.5) * strength;

    heroRef.current.style.backgroundPosition = `${50 + x}% ${50 + y}%`;
  };

  return (
    <section
      className="hero-section"
      ref={heroRef}
      onMouseMove={handleMouseMove}
    >
      {/* 🎈 Floating Shapes */}
      <div className="floating-shapes">
        <span></span>
        <span></span>
        <span></span>
        <span></span>
      </div>

 
      <h1>
        Discover, Improve, and Succeed Smarter with
        <span className="highlight"> SmartEdu.</span>
      </h1>
<p className="hero-subtext">
        Empowering students with innovation, excellence, and seamless learning experiences.
      </p>

      <Link to="/contact" className="cta-btn">
        Get Started
      </Link>
    </section>
  );
};

/* ================= ANIMATION ================= */
const fadeUp = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

/* ================= MAIN HOME ================= */
const Home = () => {
  return (
    <div className="home-page">
      <Navbar />

      <motion.div initial="hidden" animate="visible" variants={fadeUp}>
        <HeroSection />
      </motion.div>

      <motion.div whileInView="visible" initial="hidden" variants={fadeUp} viewport={{ once: true }}>
        <WelcomeMessage />
      </motion.div>

      <motion.div whileInView="visible" initial="hidden" variants={fadeUp} viewport={{ once: true }}>
        <AboutSection />
      </motion.div>

      <motion.div whileInView="visible" initial="hidden" variants={fadeUp} viewport={{ once: true }}>
        <SubjectsSection />
      </motion.div>

      <motion.div whileInView="visible" initial="hidden" variants={fadeUp} viewport={{ once: true }}>
        <SkillDevelopmentSection />
      </motion.div>

      <motion.div whileInView="visible" initial="hidden" variants={fadeUp} viewport={{ once: true }}>
        <PrincipalMessage />
      </motion.div>

      <motion.div whileInView="visible" initial="hidden" variants={fadeUp} viewport={{ once: true }}>
        <FacilitiesSection />
      </motion.div>

      <motion.div whileInView="visible" initial="hidden" variants={fadeUp} viewport={{ once: true }}>
        <AchievementsSection />
      </motion.div>

      <motion.div whileInView="visible" initial="hidden" variants={fadeUp} viewport={{ once: true }}>
        <AdmissionCTA />
      </motion.div>

      <Footer />
    </div>
  );
};

export default Home;