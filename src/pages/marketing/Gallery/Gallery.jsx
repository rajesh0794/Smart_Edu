import React from 'react';
import Navbar from '../../../components/layout/Navbar';
import Footer from '../../../components/layout/Footer';
import './gallery.css';

// Placeholder used in your screenshots
const PLACEHOLDER_AVATAR = "https://cdn-icons-png.flaticon.com/512/149/149071.png";

const Gallery = () => {
  return (
    <div className="gallery-page">
      <Navbar />

      {/* --- Hero Section (Matches design in image_2.png & image_4.png) --- */}
      <header className="gallery-hero">
        <div className="hero-content text-center">
          <h1>
            Improve, and <br />
            Succeed Smarter <br />
            with <span className="text-white">SmartEdu.</span>
          </h1>
          <button className="black-pill-btn">Learn More</button>
        </div>
      </header>

      {/* --- Gallery Placeholder Content (Matches image_4.png) --- */}
      <section className="gallery-placeholder-section">
        <div className="placeholder-content text-center">
          <img 
            src={PLACEHOLDER_AVATAR} 
            alt="Gallery Coming Soon" 
            className="placeholder-silhouette" 
          />
          <p className="placeholder-text">
            Our gallery will be updated soon with memorable moments from campus life, events, and student activities. Stay connected as we share our journey.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Gallery;