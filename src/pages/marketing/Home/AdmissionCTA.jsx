import React from 'react';
import { Link } from 'react-router-dom';

const AdmissionCTA = () => {
  return (
    <section className="cta-section">
      <h2>Confirm Your Admission Slot</h2>
      <Link to="/contact" className="cta-btn">
        Apply Now
      </Link>
    </section>
  );
};

export default AdmissionCTA;
