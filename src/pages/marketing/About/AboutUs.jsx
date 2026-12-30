import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../../components/layout/Navbar';
import Footer from '../../../components/layout/Footer';
import AdmissionCTA from '../Home/AdmissionCTA'; 
import './about.css';

const AboutUs = () => {
  return (
    <div className="about-page">
      <Navbar />

      {/* --- 1. HERO SECTION (Cream/Yellow Background) --- */}
      <header className="about-hero-section">
        <div className="about-hero-content">
          <h1>
            Improve, and <br />
            Succeed Smarter <br />
            with <span className="highlight-green">SmartEdu.</span>
          </h1>
          <p className="quote">
            "Through self-control and steady effort, one attains true understanding 
            from the teachings of the <span className="bold">Bhagavad Gita</span>."
          </p>
          <p className="quote-sub">
            "When knowledge guides action, growth and wisdom naturally follow 
            from the teachings of the <span className="bold">Bhagavad Gita</span>."
          </p>
          <a href="#why-join" className="black-btn" style={{ display: 'inline-block', textDecoration: 'none' }}>
            Learn More
          </a>
        </div>
      </header>

      <div className="about-container">
        
        {/* --- 2. LEARNING HABITS SECTION (Text Left, Image Right) --- */}
        <section className="split-section">
          <div className="text-content">
            <h2 className="section-title">
              SmartEdu helps students build strong learning habits 
              through guided education and smart technology.
            </h2>
            <p>
              SmartEdu is dedicated to creating a smarter and more meaningful learning experience 
              for every student. We blend innovative technology with structured academic guidance 
              to support effective and engaging education.
            </p>
            <p>
              Our platform encourages curiosity, discipline, and critical thinking in a supportive 
              environment. Through personalized learning tools and experienced educators, students 
              build strong academic foundations for real-world challenges. <Link to="/contact" className="link-text">SmartEdu goes beyond</Link> traditional classrooms by promoting confidence and lifelong learning habits.
            </p>
          </div>
          <div className="image-content">
       <img 
    src="/assets/about.jpg"
   alt="Students learning illustration"
   className="illustration-img"
/>
          </div>
        </section>

        {/* --- 3. SCHOOL BUILDING SECTION (Image Left, Text Right) --- */}
        <section className="split-section reverse-mobile">
          <div className="image-content">
            <img
              src="https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=1000&auto=format&fit=crop"
              alt="School Campus"
              className="photo-img"
              onError={(e) => {
                e.currentTarget.src = '/assets/about.jpg';
              }}
            />
          </div>
          <div className="text-content">
            <p className="green-text">
              Our school building is designed to provide a safe, comfortable, and inspiring 
              learning environment for students. The campus features well-ventilated classrooms, 
              modern infrastructure, and spacious learning areas.
            </p>
            <p className="green-text">
              Dedicated spaces such as libraries, laboratories, and activity rooms support 
              academic and creative growth. Our building ensures safety, cleanliness, and 
              accessibility for all students. Overall, our campus creates a positive atmosphere 
              that loves discipline and values academic excellence.
            </p>
          </div>
        </section>

        {/* --- 4. WHY JOIN US LIST --- */}
        <section id="why-join" className="why-join-section">
          <div className="why-join-title">
            <h2>Why students<br />need to join our<br />School ??</h2>
          </div>
          <div className="why-join-list">
            <ol>
              <li>Students should choose our school because we offer advanced, future-ready learning that goes beyond traditional education.</li>
              <li>We integrate modern teaching methods, smart classrooms, and digital tools to make learning engaging and effective.</li>
              <li>Our curriculum includes technology-driven subjects that build critical thinking, creativity, and problem-solving skills.</li>
              <li>Experienced educators guide students with personalized attention and innovative approaches.</li>
              <li>By joining our school, students gain the knowledge, skills, and confidence needed to succeed in a rapidly evolving world.</li>
            </ol>
          </div>
        </section>

        {/* --- 5. HOW SMARTEDU WORKS (Purple Section) --- */}
        <section className="how-it-works-section">
          <h2 className="section-heading-center">
            How does<br />SmartEdu work
          </h2>
          
          <div className="steps-grid">
            {/* Step 1 */}
            <div className="step-card">
              <div className="step-number">1</div>
              <h3>Innovation<br />Learning Methods</h3>
              <p>
                We integrate modern teaching tools, smart classrooms and interactive content 
                to make learning engaging, practical and future-ready.
              </p>
            </div>

            {/* Step 2 */}
            <div className="step-card">
              <div className="step-number">2</div>
              <h3>AI-Powered<br />Technology</h3>
              <p>
                SmartEdu uses artificial intelligence to personalize learning, analyze student 
                performance, and support smarter teaching decisions.
              </p>
            </div>

            {/* Step 3 */}
            <div className="step-card">
              <div className="step-number">3</div>
              <h3>Daily Updates &<br />Records</h3>
              <p>
                Attendance, assignments, progress reports, and announcements are updated daily, 
                keeping students, parents, and teachers informed in real time.
              </p>
            </div>
          </div>
        </section>

        {/* --- 6. LIVING OUR MISSION (Olive Section) --- */}
        <section className="living-mission-section">
          <div className="mission-header">
            <h2>Living Our mission</h2>
            <p>Our SmartEdu community is creating lasting learning improvements every day.</p>
          </div>

          <div className="quotes-grid">
            {/* Quote 1 */}
            <div className="quote-card">
              <div className="quote-icon">“</div>
              <p className="quote-text">
                "Education is the manifestation of the perfection already in man."
              </p>
              <p className="quote-author">— Swami Vivekananda</p>
            </div>

            {/* Quote 2 */}
            <div className="quote-card">
              <div className="quote-icon">“</div>
              <p className="quote-text">
                "Education is the most powerful weapon for change."
              </p>
              <p className="quote-author">— Dr. B. R. Ambedkar</p>
            </div>

            {/* Quote 3 */}
            <div className="quote-card">
              <div className="quote-icon">“</div>
              <p className="quote-text">
                "They may kill me, but they cannot kill my ideas."
              </p>
              <p className="quote-author">— Bhagat Singh</p>
            </div>
          </div>
        </section>

      </div> {/* End of about-container */}

      {/* --- 7. ADMISSION CTA (Green Banner) --- */}
      <AdmissionCTA />

      <Footer />
    </div>
  );
};

export default AboutUs;