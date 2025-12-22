import React, { useEffect, useState } from 'react';
import { auth } from '../../firebase/config';
import { onAuthStateChanged } from 'firebase/auth';
import { useNavigate } from 'react-router-dom';
import Papa from 'papaparse';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import './dashboardParent.css'; 

// 🔴 IMPORTANT: Since you uploaded a NEW CSV, make sure you publish it to the web 
// and update this link if it has changed.
const PARENT_DATA_CSV = "https://docs.google.com/spreadsheets/d/e/2PACX-1vTCtsCuwnN68tJPVELlvg_6ejDMfyHfekuBM_XCzq06sg8if5ce4znq9xImcWunQiiXbK9tdS48Rj3m/pub?output=csv";

const DashboardParent = () => {
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    // 1. Check Auth State
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        console.log("Logged in as:", user.email);
        fetchStudentData(user.email);
      } else {
        navigate('/');
      }
    });
    return () => unsubscribe();
  }, [navigate]);

  const fetchStudentData = async (email) => {
    try {
      const response = await fetch(PARENT_DATA_CSV);
      if (!response.ok) throw new Error("Failed to fetch student data.");
      
      const csvText = await response.text();

      Papa.parse(csvText, {
        header: true,
        skipEmptyLines: true,
        complete: (results) => {
          // Normalize keys to lowercase/trimmed to prevent mismatch
          const cleanData = results.data.map(row => {
            const newRow = {};
            Object.keys(row).forEach(key => {
              if(key) newRow[key.trim().toLowerCase()] = row[key]; 
            });
            return newRow;
          });

          // Find student by email
          const foundStudent = cleanData.find(row => 
            row.parent_email && row.parent_email.trim().toLowerCase() === email.trim().toLowerCase()
          );

          if (foundStudent) {
            setStudent(foundStudent);
          } else {
            setError("No student record found for this email.");
          }
          setLoading(false);
        },
        error: (err) => {
          console.error("CSV Parse Error:", err);
          setError("Data processing failed.");
          setLoading(false);
        }
      });
    } catch (err) {
      console.error("Fetch Error:", err);
      setError("Network error. Please check connection.");
      setLoading(false);
    }
  };

  // --- HELPER FUNCTIONS ---

  const openLink = (url) => {
    if (url && url.startsWith("http")) window.open(url, "_blank");
    else alert("Document pending upload.");
  };

  const getBadgeClass = (marks) => {
    // Green if marks >= 35, Red if < 35
    return Number(marks) >= 35 ? 'status-badge present' : 'status-badge absent';
  };

  // Fixes the "Not matching perc" issue
  const formatPercentage = (val) => {
    if (!val) return "0%";
    
    // 1. If it's already a string like "92.20%", return it directly
    if (String(val).includes('%')) return val;
    
    const num = parseFloat(val);
    
    // 2. If it's a decimal like 0.828 (common in Excel/Sheets), convert to 82.8%
    if (num < 1 && num > 0) {
      return (num * 100).toFixed(1) + "%";
    }
    
    // 3. If it's a regular number like 85, return 85%
    return num.toFixed(1) + "%";
  };

  // --- RENDER STATES ---

  if (loading) return (
    <div className="page-wrapper">
      <Navbar />
      <div className="loading-screen">Loading Student Profile...</div>
      <Footer />
    </div>
  );

  if (error || !student) return (
    <div className="page-wrapper">
      <Navbar />
      <div className="teacher-dash-wrapper" style={{textAlign:'center', marginTop:'80px'}}>
        <h2 style={{color:'#d32f2f'}}>Access Error</h2>
        <p>{error || "Unknown Error"}</p>
        <button className="back-nav-btn" onClick={() => navigate('/')} style={{margin:'20px auto'}}>Go Home</button>
      </div>
      <Footer />
    </div>
  );

  // --- CALCULATIONS ---
  const attendancePercent = student.days_present && student.total_working_days 
    ? Math.round((student.days_present / student.total_working_days) * 100) 
    : 0;

  // --- MAIN DASHBOARD ---
  return (
    <div className="page-wrapper">
      <Navbar />

      <div className="teacher-dash-wrapper">
        
        {/* 1. Header & Back Button */}
        <div className="dash-header-row">
            <button className="back-nav-btn" onClick={() => navigate(-1)}>
                <span>‹</span> Back
            </button>
            <div className="dash-pill-title">Parent Portal</div>
            <div style={{width: '80px'}}></div>
        </div>

        {/* 2. Welcome Banner */}
        <div className="edu-banner teacher-banner">
          <div className="banner-inner">
            <h1>Welcome to SmartEdu</h1>
            <h2 className="edu-logo-text">Student: <span>{student.student_name}</span></h2>
          </div>
        </div>

        {/* 3. Profile Stats Cards */}
        <div className="profile-stats-container">
            {/* Student Card */}
            <div className="teacher-profile-box border-blue">
                <div className="teacher-avatar" style={{backgroundColor: '#e3f2fd', color:'#1565c0'}}>🎓</div>
                <h3>{student.student_name}</h3>
                <p>Reg No: {student.reg_no} | {student.class_section}</p>
            </div>

            {/* Teacher Card */}
            <div className="teacher-profile-box border-green">
                <div className="teacher-avatar" style={{backgroundColor: '#e8f5e9', color:'#2e7d32'}}>👩‍🏫</div>
                <h3>In-Charge: {student.class_teacher}</h3>
                <p>📞 {student.teacher_phone}</p>
                <button 
                  onClick={() => window.open(`tel:${student.teacher_phone}`)}
                  style={{marginTop:'10px', fontSize:'0.8rem', padding:'8px 12px', cursor:'pointer', border:'none', background:'#f0f0f0', borderRadius:'5px', fontWeight:'bold'}}
                >
                  Call Teacher
                </button>
            </div>

            {/* Attendance Card */}
            <div className="stat-card border-yellow">
                <h4>Attendance</h4>
                <h2>{attendancePercent}%</h2>
                <p style={{fontSize:'0.8rem', color:'#666', margin:0}}>
                  ({student.days_present}/{student.total_working_days} Days Present)
                </p>
            </div>
        </div>

        {/* 4. TABLE: Summative Assessment 1 (Semester 1) */}
        <div className="dashboard-grid">
            <div style={{width:'100%'}}>
                <h3 className="section-title-blue">SUMMATIVE ASSESSMENT 1 (Semester 1)</h3>
                <div className="table-container">
                  <table className="student-table">
                    <thead>
                      <tr><th>Subject</th><th>Marks Obtained</th><th>Result</th></tr>
                    </thead>
                    <tbody>
                      <tr><td>English</td><td>{student.s1_eng}</td><td><span className={getBadgeClass(student.s1_eng)}>{student.s1_eng >= 35 ? "Pass" : "Fail"}</span></td></tr>
                      <tr><td>Mathematics</td><td>{student.s1_math}</td><td><span className={getBadgeClass(student.s1_math)}>{student.s1_math >= 35 ? "Pass" : "Fail"}</span></td></tr>
                      <tr><td>Science</td><td>{student.s1_science}</td><td><span className={getBadgeClass(student.s1_science)}>{student.s1_science >= 35 ? "Pass" : "Fail"}</span></td></tr>
                      <tr><td>Social Studies</td><td>{student.s1_social}</td><td><span className={getBadgeClass(student.s1_social)}>{student.s1_social >= 35 ? "Pass" : "Fail"}</span></td></tr>
                      <tr><td>First Language</td><td>{student.s1_first_lang}</td><td><span className={getBadgeClass(student.s1_first_lang)}>{student.s1_first_lang >= 35 ? "Pass" : "Fail"}</span></td></tr>
                      {/* Total Row */}
                      <tr style={{backgroundColor:'#e3f2fd', fontWeight:'bold'}}>
                        <td>TOTAL</td>
                        <td>{student.s1_total} / 500</td>
                        <td>{formatPercentage(student.s1_percent)}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
            </div>
        </div>

        {/* 5. TABLE: Summative Assessment 2 (Semester 2) */}
        <div className="dashboard-grid" style={{marginTop:'30px'}}>
            <div style={{width:'100%'}}>
                <h3 className="section-title-blue" style={{borderLeftColor: '#ff9800', color: '#e65100'}}>SUMMATIVE ASSESSMENT 2 (Semester 2)</h3>
                <div className="table-container">
                  <table className="student-table">
                    <thead>
                      <tr><th>Subject</th><th>Marks Obtained</th><th>Result</th></tr>
                    </thead>
                    <tbody>
                      <tr><td>English</td><td>{student.s2_eng}</td><td><span className={getBadgeClass(student.s2_eng)}>{student.s2_eng >= 35 ? "Pass" : "Fail"}</span></td></tr>
                      <tr><td>Mathematics</td><td>{student.s2_math}</td><td><span className={getBadgeClass(student.s2_math)}>{student.s2_math >= 35 ? "Pass" : "Fail"}</span></td></tr>
                      <tr><td>Science</td><td>{student.s2_science}</td><td><span className={getBadgeClass(student.s2_science)}>{student.s2_science >= 35 ? "Pass" : "Fail"}</span></td></tr>
                      <tr><td>Social Studies</td><td>{student.s2_social}</td><td><span className={getBadgeClass(student.s2_social)}>{student.s2_social >= 35 ? "Pass" : "Fail"}</span></td></tr>
                      <tr><td>First Language</td><td>{student.s2_first_lang}</td><td><span className={getBadgeClass(student.s2_first_lang)}>{student.s2_first_lang >= 35 ? "Pass" : "Fail"}</span></td></tr>
                      {/* Total Row */}
                      <tr style={{backgroundColor:'#fff3e0', fontWeight:'bold'}}>
                        <td>TOTAL</td>
                        <td>{student.s2_total} / 500</td>
                        <td>{formatPercentage(student.s2_percent)}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
            </div>
        </div>

        {/* 6. DOWNLOADS SECTION */}
        <div style={{marginTop: '40px'}}>
            <h3 className="section-title-blue" style={{borderLeftColor:'#2e7d32', color:'#2e7d32'}}>📂 DOWNLOADS & REPORTS</h3>
            <div className="links-grid">
                
                <div onClick={() => openLink(student.progress_report_pdf)} className="link-card border-blue">
                    <div className="link-icon">📄</div>
                    <div className="link-info"><h5>Report Card</h5><p>Download PDF</p></div>
                </div>

                <div onClick={() => openLink(student.fees_pdf)} className="link-card border-orange">
                    <div className="link-icon">💳</div>
                    <div className="link-info"><h5>Fee Structure</h5><p>View Receipt</p></div>
                </div>

                <div onClick={() => openLink(student.weekly_test_pdf)} className="link-card border-green">
                    <div className="link-icon">📝</div>
                    <div className="link-info"><h5>Weekly Tests</h5><p>View Answer Sheets</p></div>
                </div>

                <div onClick={() => openLink(student.timetable_pdf)} className="link-card border-yellow">
                    <div className="link-icon">📅</div>
                    <div className="link-info"><h5>Timetable</h5><p>Class Schedule</p></div>
                </div>

                <div onClick={() => openLink(student.exams_pdf)} className="link-card border-red">
                    <div className="link-icon">📢</div>
                    <div className="link-info"><h5>Exam Dates</h5><p>Download Syllabus</p></div>
                </div>

            </div>
        </div>

      </div>
      <Footer />
    </div>
  );
};

export default DashboardParent;