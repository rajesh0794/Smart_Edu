import React from 'react';

const PrincipalMessage = () => {
  return (
    <section className="section-box principal-section">
      <div
        className="principal-avatar"
        aria-label="Principal portrait illustration"
        style={{
          flexShrink: 0,
          background: 'linear-gradient(135deg, #dcfce7 0%, #bbf7d0 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <svg viewBox="0 0 120 120" width="75%" height="75%" role="img" aria-label="Principal">
          <circle cx="60" cy="40" r="22" fill="#166534" />
          <path d="M24 102c2-22 18-34 36-34s34 12 36 34" fill="#166534" />
          <path d="M46 72l14 14 14-14" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <circle cx="60" cy="40" r="18" fill="#86efac" opacity="0.25" />
        </svg>
      </div>

      <div className="principal-text">
        <h2>Principal Message</h2>
        <p>
          It is my pleasure to welcome you to our school, a place where learning is inspired, values are nurtured, and every child&apos;s potential is celebrated. As Principal, my vision is to create an environment where students feel motivated to explore, question, and grow with confidence.
          At our institution, we believe that education is not just about imparting knowledge, but about shaping character, building strong values, and preparing young learners for the challenges of tomorrow. With the support of our dedicated teaching team, modern learning tools, and a student-centered approach, we strive to make education meaningful, engaging, and future-ready.
          Together with parents and teachers, we are committed to guiding our students towards excellence—academically, emotionally, and socially. I look forward to building a bright and successful future for every child who walks through our doors.
        </p>
        <p>
          <strong>– Vivek Kumar, M.Sc, B.Ed</strong>
        </p>
      </div>
    </section>
  );
};

export default PrincipalMessage;
