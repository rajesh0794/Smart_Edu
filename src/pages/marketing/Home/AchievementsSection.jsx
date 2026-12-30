import React from 'react';

const AchievementsSection = () => {
  return (
    <section className="section-box achievement-section">
      <div
        className="achievement-icon"
        aria-label="Achievements medal"
        style={{
          flexShrink: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <svg viewBox="0 0 120 120" width="160" height="160" role="img" aria-label="Achievements">
          <circle cx="60" cy="60" r="52" fill="#fef3c7" stroke="#f59e0b" strokeWidth="4" />
          <path
            d="M60 22l10.8 22 24.2 3.5-17.5 17 4.1 24.1L60 77.2 38.4 88.6l4.1-24.1-17.5-17 24.2-3.5L60 22z"
            fill="#f59e0b"
            stroke="#d97706"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <div>
        <h2>Achievements &amp; Activities</h2>
        <p>
          At our school, we believe that true education extends beyond the classroom. Our students consistently excel in academics, sports, arts, and various co-curricular activities. Their achievements reflect our commitment to nurturing talent, building confidence, and encouraging holistic development.
          We take pride in our students who excel in examinations, inter-school competitions, Olympiads, cultural events, and sports tournaments. Their hard work, guided by our dedicated educators, has earned recognition at district, state, and national levels.
          Alongside achievements, we organize a wide range of activities throughout the year—science fairs, cultural festivals, art exhibitions, talent shows, debates, quizzes, field trips, and sports meets. These experiences help students discover their interests, develop essential life skills, and grow into confident and creative individuals.
          Our school continues to celebrate every milestone and success, big or small, as each one contributes to shaping well-rounded, responsible, and future-ready learners.
        </p>
      </div>
    </section>
  );
};

export default AchievementsSection;
