import React, { useEffect, useState } from 'react';
import { auth, db } from '../../firebase/config'; 
import { doc, getDoc } from 'firebase/firestore';
import { useNavigate } from 'react-router-dom';
import Papa from 'papaparse'; 
import './dashboardTeacher.css';

import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';

// --- MASTER CONFIGURATION: 10 CLASSES ---
// I have mapped your 10 distinct Google Sheet files here.
const TEACHER_SHEETS_CONFIG = [
  { 
    email: "anitha@smartedu.com", 
    sheetUrl: "https://docs.google.com/spreadsheets/d/12miOQoez-oG15kNzYS21PmlbAyhACIFCHBS3PsptA68/edit?gid=1177191618#gid=1177191618"
  },
  { 
    email: "lakshmi@smartedu.com", 
    sheetUrl: "https://docs.google.com/spreadsheets/d/1U3fr6zEOf1QTSw5MuztgoAAMo6k2ovjIds6IcNSkV-A/edit?gid=1177191618#gid=1177191618"
  },
  { 
    email: "suresh.gupta@smartedu.com", 
    sheetUrl: "https://docs.google.com/spreadsheets/d/17E6zOSiEXqIhpJllYl3Sk2-6g-RHF6-qDW17k1CFeXA/edit?gid=1177191618#gid=1177191618"
  },
  { 
    email: "ananya.reddy@smartedu.com", 
    sheetUrl: "https://docs.google.com/spreadsheets/d/1HFkNhquxehS96mxHUCvMhhLrHVdIq33b32EzmuHGC2o/edit?gid=1177191618#gid=1177191618"
  },
  { 
    email: "aadhira@smartedu.com", 
    sheetUrl: "https://docs.google.com/spreadsheets/d/1rWwEzramIGkompvfO8xvRteN8yx7umAJEmHhcJ1sAQ0/edit?gid=1177191618#gid=1177191618"
  },
  { 
    email: "padma@smartedu.com", 
    sheetUrl: "https://docs.google.com/spreadsheets/d/16EdN9wrBvXzQPaVXBW0lWd5O66raCO2eWE2wK2pAM2w/edit?gid=1177191618#gid=1177191618"
  },
  { 
    email: "agastya@smartedu.com", 
    sheetUrl: "https://docs.google.com/spreadsheets/d/11wC3rNN9SYRlXoz7r7X_0qe5-9cyDlwoPSLX6H6iey0/edit?gid=1177191618#gid=1177191618"
  },
  { 
    email: "prasad.rao@smartedu.com", 
    sheetUrl: "https://docs.google.com/spreadsheets/d/1a0HolevXmQK1PMpKM1Dv5eJP7Aebo-HM7d0vKKOLZl0/edit?gid=1177191618#gid=1177191618"
  },
  { 
    email: "suraj.dev@smartedu.com", 
    sheetUrl: "https://docs.google.com/spreadsheets/d/1Wn0MgmovE8UxJJXcZTEiHON_bnxg8SHvVCaZeED414I/edit?gid=1177191618#gid=1177191618"
  },
  { 
    email: "m.durga@smartedu.com", 
    sheetUrl: "https://docs.google.com/spreadsheets/d/1YM4VhKm3NwV0uyYdNzk02LYaHVWZPyYKeaGM6P7GBVY/edit?gid=1177191618#gid=1177191618"
  }
];

// Helper to convert "Edit URL" to "CSV Export URL" for counting students
const getCsvUrl = (sheetUrl) => {
  if (!sheetUrl) return null;
  // Replace '/edit' with '/export?format=csv'
  return sheetUrl.replace(/\/edit.*$/, "/export?format=csv&gid=1177191618");
};

const DashboardTeacher = () => {
  const [teacher, setTeacher] = useState(null);
  const [studentCount, setStudentCount] = useState(0);
  const [myConfig, setMyConfig] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const initDashboard = async () => {
      try {
        const user = auth.currentUser;
        if (!user) { navigate('/'); return; }

        // 1. Get Teacher Profile
        const teacherDocRef = doc(db, "teachers", user.email); 
        const teacherSnap = await getDoc(teacherDocRef);
        
        if (teacherSnap.exists()) {
          const data = teacherSnap.data();
          setTeacher(data);

          // 2. Find their specific sheet configuration
          const config = TEACHER_SHEETS_CONFIG.find(c => c.email === user.email);
          setMyConfig(config);

          // 3. Fetch Student Count from their Sheet (if config exists)
          if (config && config.sheetUrl) {
            const csvLink = getCsvUrl(config.sheetUrl);
            
            try {
              const response = await fetch(csvLink);
              const csvText = await response.text();
              
              Papa.parse(csvText, {
                header: true,
                // Skips lines until it finds "STUDENT NAME" (The fix for your file format)
                beforeFirstChunk: (chunk) => {
                  const lines = chunk.split('\n');
                  const headerIndex = lines.findIndex(l => l.toUpperCase().includes("STUDENT NAME"));
                  return headerIndex === -1 ? chunk : lines.slice(headerIndex).join('\n');
                },
                complete: (results) => {
                  // Count valid rows
                  const count = results.data.filter(r => r["STUDENT NAME"] && r["STUDENT NAME"] !== "").length;
                  setStudentCount(count);
                  setLoading(false);
                }
              });
            } catch (csvErr) {
              console.error("CSV Fetch Error", csvErr);
              setLoading(false);
            }
          } else {
            setLoading(false);
          }
        } else {
          setLoading(false);
        }
      } catch (err) {
        console.error("Error:", err);
        setLoading(false);
      }
    };
    initDashboard();
  }, [navigate]);

  // --- ACTION: OPEN GOOGLE SHEET ---
  const handleOpenSheet = () => {
    if (myConfig && myConfig.sheetUrl) {
      window.open(myConfig.sheetUrl, "_blank");
    } else {
      alert("No attendance sheet linked for this account.");
    }
  };

  if (loading) return <div className="loading-screen">Loading Dashboard...</div>;

  return (
    <div className="page-wrapper">
      <Navbar />

      <div className="teacher-dash-wrapper">
        
        {/* --- HERO BANNER --- */}
        <div className="edu-banner">
          <div className="banner-inner">
            <h1>Improve, and <br/> Succeed Smarter</h1>
            <h2 className="edu-logo-text">with <span>SmartEdu.</span></h2>
            <button className="learn-btn">Learn More</button>
          </div>
        </div>

        {/* --- HEADER --- */}
        <div className="dash-header-row">
            <button className="back-nav-btn" onClick={() => navigate(-1)}>
                <span>‹</span> Back
            </button>
            <div className="dash-pill-title">Teacher Dashboard</div>
            <div style={{width: '80px'}}></div>
        </div>

        {/* --- PROFILE & STATS --- */}
        <div className="profile-stats-container">
            <div className="teacher-profile-box">
                <div className="teacher-avatar">
                    <svg viewBox="0 0 24 24" fill="#888"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
                </div>
                <h3>{teacher?.name || "Teacher"}</h3>
                <p>{teacher?.email}</p>
            </div>

            <div className="stats-cards-row">
                <div className="stat-card">
                    <div className="icon orange">📚</div>
                    <h4>Courses</h4>
                    <h2>6</h2>
                </div>
                <div className="stat-card">
                    <div className="icon green">👨‍🏫</div>
                    <h4>Classes</h4>
                    <h2>1</h2>
                </div>
                <div className="stat-card">
                    <div className="icon blue">🎓</div>
                    <h4>Total Students</h4>
                    <h2>{studentCount}</h2>
                </div>
            </div>
        </div>

        {/* --- MAIN GRID --- */}
        <div className="dashboard-grid">
            {/* Schedule Section */}
            <div className="schedule-section">
                <h3 className="section-title-blue">WEEKLY COURSE SCHEDULE</h3>
                <div className="schedule-table-img">
                   {/* (Keeping your visual schedule unchanged) */}
                   <div className="sched-header">
                        <span>Week</span> <span>14<br/>Mon</span> <span>15<br/>Tue</span> <span className="active">16<br/>Wed</span> <span>17<br/>Thu</span> <span>18<br/>Fri</span> <span>19<br/>Sat</span> <span>20<br/>Sun</span>
                    </div>
                    <div className="sched-body">
                        <div className="time-row">09:00</div>
                        <div className="time-row">10:00</div>
                        <div className="class-block pink" style={{top: '60px', left: '12%'}}>
                            <b>7th</b><br/>09:30 - 11:20
                        </div>
                        <div className="time-row">11:00</div>
                        <div className="class-block purple" style={{top: '120px', left: '36%'}}>
                            <b>4th</b><br/>11:30 - 12:30
                        </div>
                        <div className="class-block purple-light" style={{top: '120px', left: '48%'}}>
                            <b>6th</b><br/>11:30 - 12:30
                        </div>
                        <div className="time-row">12:00</div>
                        <div className="class-block yellow" style={{top: '160px', left: '60%'}}>
                            <b>10th</b><br/>12:00 - 13:40
                        </div>
                        <div className="time-row">13:00</div>
                        <div className="time-row">14:00</div>
                        <div className="class-block cyan" style={{top: '220px', left: '36%'}}>
                            <b>9th</b><br/>14:00 - 15:40
                        </div>
                        <div className="time-row">15:00</div>
                        <div className="class-block orange" style={{top: '260px', left: '60%'}}>
                            <b>8th</b><br/>15:00 - 16:00
                        </div>
                        <div className="time-row">16:00</div>
                    </div>
                </div>
            </div>

            {/* Calendar Section */}
            <div className="calendar-events-section">
                <div className="mini-calendar">
                    <h4>Calendar</h4>
                    <div className="cal-header">
                        <span>←</span> February 2024 <span>→</span>
                    </div>
                    <div className="cal-grid">
                        <span className="day-name">Mon</span> <span className="day-name">Tue</span> <span className="day-name">Wed</span> <span className="day-name">Thu</span> <span className="day-name">Fri</span> <span className="day-name">Sat</span> <span className="day-name">Sun</span>
                        <span></span> <span></span> <span></span> <span>1</span> <span>2</span> <span>3</span> <span>4</span>
                        <span>5</span> <span>6</span> <span>7</span> <span>8</span> <span>9</span> <span>10</span> <span>11</span>
                        <span>12</span> <span>13</span> <span>14</span> <span>15</span> <span>16</span> <span>17</span> <span>18</span>
                        <span>19</span> <span>20</span> <span>21</span> <span>22</span> <span>23</span> <span>24</span> <span>25</span>
                        <span>26</span> <span>27</span> <span>28</span> <span>29</span> <span>30</span> <span>31</span>
                    </div>
                </div>

                <div className="events-box">
                    <h4>Upcoming Events School</h4>
                    <p className="sub-date">2026 1st June Monday - 22 April Sunday</p>
                    <div className="event-item border-red">
                        <div className="evt-icon">🔴</div>
                        <div className="evt-info">
                            <h5>Ugadi</h5>
                            <p>2nd of February - Tuesday<br/>11:30 - 12:30</p>
                        </div>
                    </div>
                    {/* Add more events as needed */}
                </div>
            </div>
        </div>

        {/* --- EXAM DATES --- */}
        <div className="exams-header">
             <span className="icon">📄</span> Exams Dates
        </div>

        <div className="exam-card border-left-red">
             <div className="card-title">WEEKLY TESTS</div>
             <table className="exam-table">
                 <thead><tr><th>Date</th><th>Test type</th><th>Subjects</th></tr></thead>
                 <tbody>
                     <tr><td>06-07-2025</td><td>Weekly test</td><td>English</td></tr>
                     <tr><td>07-06-2025</td><td>Weekly test</td><td>Mathematics</td></tr>
                 </tbody>
             </table>
        </div>

        {/* --- LINKS SECTION (The Important Part) --- */}
        <div className="bottom-links-grid">
            <div className="homework-section">
                <h4>✅ Homework Update Weekly</h4>
                <ul>
                    <li><span className="dot yellow"></span> English <span className="chk">✔</span></li>
                    <li><span className="dot blue"></span> Mathematics <span className="chk">✔</span></li>
                    <li><span className="dot green"></span> First Language <span className="chk">✔</span></li>
                    <li><span className="dot red"></span> Science <span className="chk">✔</span></li>
                </ul>
            </div>
            
            <div className="links-section">
                <ul>
                    {/* THIS CLICKABLE BUTTON OPENS THE SPECIFIC SHEET */}
                    <li 
                      onClick={handleOpenSheet} 
                      className="clickable-link" 
                      style={{
                        cursor: 'pointer', 
                        color: '#d32f2f', // Red color to stand out
                        fontWeight: 'bold',
                        transition: 'all 0.2s',
                        borderBottom: '1px dashed #d32f2f'
                      }}
                      onMouseOver={(e) => e.target.style.opacity = '0.7'}
                      onMouseOut={(e) => e.target.style.opacity = '1'}
                    >
                        🔴 Daily Attendance (Click Here ↗)
                    </li>
                    
                    {/* Other links can be hooked up similarly if needed */}
                    <li>🔴 Students Details</li>
                    <li>🔴 Fees Structure</li>
                    <li>🔴 Academic Calendar</li>
                    <li>🔴 Exam Schedule</li>
                </ul>
            </div>
        </div>

      </div>
      <Footer />
    </div>
  );
};

export default DashboardTeacher;