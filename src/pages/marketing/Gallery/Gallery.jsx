import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../../components/layout/Navbar';
import Footer from '../../../components/layout/Footer';
import './gallery.css';

const UPCOMING_ALBUMS = [
  {
    title: 'Annual Sports Meet',
    subtitle: 'Track events, team tournaments, and prize distribution.',
    icon: '🏆',
    bg: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)',
  },
  {
    title: 'Science & Tech Exhibition',
    subtitle: 'Student robotics, AI projects, and hands-on lab showcases.',
    icon: '🔬',
    bg: 'linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%)',
  },
  {
    title: 'Cultural Celebrations',
    subtitle: 'Festivals, assemblies, performances, and campus memories.',
    icon: '🎭',
    bg: 'linear-gradient(135deg, #dcfce7 0%, #bbf7d0 100%)',
  },
];

const Gallery = () => {
  return (
    <div className="gallery-page">
      <Navbar />

      <header className="gallery-hero">
        <div className="hero-content text-center">
          <h1>
            Improve, and <br />
            Succeed Smarter <br />
            with <span className="text-highlight">SmartEdu.</span>
          </h1>
          <Link to="/about" className="black-pill-btn">
            Learn More
          </Link>
        </div>
      </header>

      <section className="gallery-placeholder-section">
        <div className="gallery-inner">
          <div className="placeholder-content text-center">
            <div className="gallery-icon-badge" aria-hidden="true">
              <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="#166534" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="18" height="18" rx="3" ry="3" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <polyline points="21 15 16 10 5 21" />
              </svg>
            </div>
            <h2 className="gallery-heading">Campus Gallery Coming Soon</h2>
            <p className="placeholder-text">
              Our gallery will be updated soon with memorable moments from campus life, events, and student activities. Stay connected as we share our journey.
            </p>
          </div>

          <div className="gallery-preview-grid">
            {UPCOMING_ALBUMS.map((album) => (
              <div className="album-card" key={album.title}>
                <div className="album-thumb" style={{ background: album.bg }}>
                  <span role="img" aria-label={album.title}>{album.icon}</span>
                </div>
                <div className="album-body">
                  <h3>{album.title}</h3>
                  <p>{album.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Gallery;
