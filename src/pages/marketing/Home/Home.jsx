import React from 'react';

// Layout Components
import Navbar from '../../../components/layout/Navbar';
import Footer from '../../../components/layout/Footer';

// Styles
import './Home.css';

// Page Sections
import HeroSection from './HeroSection';
import WelcomeMessage from './WelcomeMessage';
import AboutSection from './AboutSection';
import SubjectsSection from './SubjectsSection';
import SkillDevelopmentSection from './SkillDevelopmentSection';
import PrincipalMessage from './PrincipalMessage';
import FacilitiesSection from './FacilitiesSection';
import AchievementsSection from './AchievementsSection';
import AdmissionCTA from './AdmissionCTA';

const Home = () => {
  return (
    <div className="home-page">
      <Navbar />
      <HeroSection />
      <WelcomeMessage />
      <AboutSection />
      <SubjectsSection />
      <SkillDevelopmentSection />
      <PrincipalMessage />
      <FacilitiesSection />
      <AchievementsSection />
      <AdmissionCTA />
      <Footer />
    </div>
  );
};

export default Home;