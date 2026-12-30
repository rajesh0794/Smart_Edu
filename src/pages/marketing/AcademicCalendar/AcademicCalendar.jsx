import React from 'react';
import Navbar from '../../../components/layout/Navbar';
import Footer from '../../../components/layout/Footer';
import './academicCalendar.css';

const AcademicCalendar = () => {
  
  // --- CONFIGURATION ---
  // Replace this path with where you put your PDF.
  // If you put 'calendar.pdf' inside your 'public' folder, use "/calendar.pdf"
  const PDF_DOWNLOAD_LINK = "/assets/SmartEdu-Academic-Calendar-2025.pdf"; 

  const monthEvents = [
    { month: "June 2025", events: [{ date: "12th", name: "School Reopens" }, { date: "21st", name: "International Yoga Day" }] },
    { month: "July 2025", events: [{ date: "15th", name: "Unit Test 1 Begins" }, { date: "28th", name: "World Nature Conservation Day" }] },
    { month: "August 2025", events: [{ date: "15th", name: "Independence Day Celebration" }, { date: "29th", name: "National Sports Day" }] },
    { month: "September 2025", events: [{ date: "5th", name: "Teachers' Day" }, { date: "20th", name: "Half-Yearly Exams Begin" }] },
    { month: "October 2025", events: [{ date: "2nd", name: "Gandhi Jayanti" }, { date: "25th", name: "Science Exhibition" }] },
    { month: "November 2025", events: [{ date: "14th", name: "Children's Day / Sports Meet" }, { date: "20th", name: "Unit Test 2 Begins" }] },
    { month: "December 2025", events: [{ date: "22nd", name: "Mathematics Day" }, { date: "25th", name: "Christmas Holiday" }] },
    { month: "January 2026", events: [{ date: "14th", name: "Pongal / Makar Sankranti" }, { date: "26th", name: "Republic Day Celebration" }] },
    { month: "February 2026", events: [{ date: "15th", name: "Annual Cultural Day" }, { date: "28th", name: "National Science Day" }] },
    { month: "March 2026", events: [{ date: "10th", name: "Final Examinations Begin" }, { date: "31st", name: "Academic Year Closing" }] },
  ];

  return (
    <div className="calendar-page">
      <Navbar />

      {/* --- 1. HERO SECTION (Green Gradient) --- */}
      <header className="calendar-hero">
        <div className="hero-content text-center">
          <h1>
            Plan, Prepare, and <br />
            Progress with <br />
            <span className="text-highlight">SmartEdu.</span>
          </h1>
          <p className="hero-sub">
            Stay ahead of your schedule. Keep track of exams, holidays, and events 
            for the Academic Year 2025-2026.
          </p>
          
          {/* --- CHANGED: Button is now an Anchor (Link) tag --- */}
          <a 
            href={PDF_DOWNLOAD_LINK} 
            download="SmartEdu-Calendar-2025.pdf" // This forces the browser to download the file
            className="black-pill-btn download-link"
            target="_blank" 
            rel="noreferrer"
          >
            Download PDF
          </a>

        </div>
      </header>

      <div className="calendar-container">
        
        {/* --- 2. ACADEMIC TERMS (Cards) --- */}
        <section className="section-container">
          <h2 className="section-title text-center">Academic Terms</h2>
          <div className="terms-grid">
            <div className="term-card">
              <div className="term-badge">Term 1</div>
              <h3>April – September</h3>
              <p>Focus on foundational concepts, mid-term assessments, and initial project submissions.</p>
            </div>
            <div className="term-card">
              <div className="term-badge">Term 2</div>
              <h3>October – March</h3>
              <p>Advanced topics, annual sports meet, cultural fests, and final examinations.</p>
            </div>
          </div>
        </section>

        {/* --- 3. MONTHLY EVENTS GRID --- */}
        <section className="section-container bg-cream rounded-section">
          <h2 className="section-title text-center">Monthly Planner</h2>
          <div className="months-grid">
            {monthEvents.map((item, index) => (
              <div className="month-card" key={index}>
                <div className="month-header">{item.month}</div>
                <ul className="event-list">
                  {item.events.map((event, idx) => (
                    <li key={idx}>
                      <span className="event-date">{event.date}</span>
                      <span className="event-name">{event.name}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* --- 4. HOLIDAYS LIST (Table Style) --- */}
        <section className="section-container">
          <h2 className="section-title text-center">Major Holidays</h2>
          <div className="holidays-wrapper">
            <table className="holidays-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Occasion</th>
                  <th>Day</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>15 Aug 2025</td>
                  <td>Independence Day</td>
                  <td>Friday</td>
                </tr>
                <tr>
                  <td>02 Oct 2025</td>
                  <td>Gandhi Jayanti</td>
                  <td>Thursday</td>
                </tr>
                <tr>
                  <td>25 Dec 2025</td>
                  <td>Christmas</td>
                  <td>Thursday</td>
                </tr>
                <tr>
                  <td>14 Jan 2026</td>
                  <td>Pongal / Makar Sankranti</td>
                  <td>Wednesday</td>
                </tr>
                <tr>
                  <td>26 Jan 2026</td>
                  <td>Republic Day</td>
                  <td>Monday</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

      </div>

      <Footer />
    </div>
  );
};

export default AcademicCalendar;