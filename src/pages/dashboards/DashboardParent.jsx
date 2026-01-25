import React, { useEffect, useState } from 'react';
import { auth } from '../../firebase/config';
import { onAuthStateChanged } from 'firebase/auth';
import { useNavigate } from 'react-router-dom';
import Papa from 'papaparse';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import './dashboardParent.css'; 

// ✅ The Google Sheet CSV Link
const PARENT_DATA_CSV = "https://docs.google.com/spreadsheets/d/e/2PACX-1vTCtsCuwnN68tJPVELlvg_6ejDMfyHfekuBM_XCzq06sg8if5ce4znq9xImcWunQiiXbK9tdS48Rj3m/pub?output=csv";

const DashboardParent = () => {
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [debugInfo, setDebugInfo] = useState({ email: '', status: 'Initializing...' });
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        setDebugInfo({ email: user.email, status: 'Fetching CSV...' });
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
      const csvText = await response.text();
      
      Papa.parse(csvText, {
        header: true,
        skipEmptyLines: true,
        complete: (results) => {
          const cleanData = results.data.map(row => {
            const newRow = {};
            Object.keys(row).forEach(key => {
              if(key) newRow[key.trim().toLowerCase()] = row[key]; 
            });
            return newRow;
          });

          const foundStudent = cleanData.find(row => 
            row.parent_email && row.parent_email.trim().toLowerCase() === email.trim().toLowerCase()
          );

          if (foundStudent) {
            setStudent(foundStudent);
          } else {
            setDebugInfo(prev => ({ ...prev, status: 'Email not found in CSV' }));
          }
          setLoading(false);
        }
      });
    } catch (error) {
      console.error("Error fetching CSV:", error);
      setDebugInfo(prev => ({ ...prev, status: 'Network Error fetching CSV' }));
      setLoading(false);
    }
  };

  const openLink = (url) => {
    if (url && url.startsWith("http")) window.open(url, "_blank");
    else alert("Document not available yet.");
  };

  const getBadgeClass = (marks) => {
    return Number(marks) >= 35 ? 'status-badge present' : 'status-badge absent';
  };

  // --- LOADING SCREEN ---
  if (loading) {
    return (
      <div className="page-wrapper">
        <Navbar />
        <div className="loading-screen">
          <p>Loading Dashboard...</p>
        </div>
        <Footer />
      </div>
    );
  }

  // --- ERROR SCREEN ---
  if (!student) {
    return (
      <div className="page-wrapper">
        <Navbar />
        <div className="teacher-dash-wrapper" style={{textAlign: 'center', marginTop: '50px'}}>
          <div style={{background: '#ffebee', padding: '30px', borderRadius: '15px', border: '1px solid #ef5350'}}>
            <h2 style={{color: '#c62828'}}>⚠️ Access Issue: No Match Found</h2>
            <p>Logged in as: <strong>{debugInfo.email}</strong></p>
            <p>Status: {debugInfo.status}</p>
            <button className="back-nav-btn" onClick={() => navigate('/')} style={{margin: '20px auto', background:'#fff', border:'1px solid #ccc'}}>
              Return Home
            </button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  // --- CALCULATIONS ---
  
  // 1. Attendance: (Days Present / Working Days) * 100
  const attendancePercent = student.days_present && student.total_working_days 
    ? Math.round((student.days_present / student.total_working_days) * 100) 
    : 0;

  // 2. Total Percentage: Fixes the mismatch issue. 
  // If data is "84.20%", we just parse it. We do NOT multiply by 100.
  const totalPercent = student.s1_percent 
    ? parseFloat(student.s1_percent).toFixed(1) 
    : "0.0";

  return (
    <div className="page-wrapper">
      <Navbar />
      
      <div className="teacher-dash-wrapper">
        
        {/* Back Button */}
        <button className="back-nav-btn" onClick={() => navigate(-1)}>
            <span>‹</span> Back to Home
        </button>

        {/* Hero Banner */}
        <div className="edu-banner teacher-banner">
          <div className="banner-inner">
            <h1>Welcome to SmartEdu</h1>
            <h2 className="edu-logo-text">
              Parent Portal | <span>{student.student_name}</span>
            </h2>
          </div>
        </div>

        {/* Action Bar (Profile Stats) */}
        <div className="action-bar">
           <div className="stats-pill">
             <strong>Student:</strong> {student.student_name}
           </div>
           <div className="stats-pill">
             <strong>Class:</strong> {student.class_section}
           </div>
           <div className="stats-pill">
             <strong>Teacher:</strong> {student.class_teacher}
           </div>
           <div className="stats-pill">
             <strong>Attendance:</strong> {attendancePercent}%
           </div>
        </div>

        {/* Academic Performance Table */}
        <div className="table-container">
            <h3 className="table-title">Academic Performance (Semester 1)</h3>
            
            <div style={{ overflowX: 'auto' }}>
              <table className="student-table">
                <thead>
                  <tr>
                    <th>Subject</th>
                    <th>Marks Scored</th>
                    <th>Total</th>
                    <th>Result</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>English</td>
                    <td>{student.s1_eng}</td>
                    <td>100</td>
                    <td><span className={getBadgeClass(student.s1_eng)}>{student.s1_eng >= 35 ? "PASS" : "FAIL"}</span></td>
                  </tr>
                  <tr>
                    <td>Mathematics</td>
                    <td>{student.s1_math}</td>
                    <td>100</td>
                    <td><span className={getBadgeClass(student.s1_math)}>{student.s1_math >= 35 ? "PASS" : "FAIL"}</span></td>
                  </tr>
                  <tr>
                    <td>Science</td>
                    <td>{student.s1_science}</td>
                    <td>100</td>
                    <td><span className={getBadgeClass(student.s1_science)}>{student.s1_science >= 35 ? "PASS" : "FAIL"}</span></td>
                  </tr>
                  <tr>
                    <td>Social Studies</td>
                    <td>{student.s1_social}</td>
                    <td>100</td>
                    <td><span className={getBadgeClass(student.s1_social)}>{student.s1_social >= 35 ? "PASS" : "FAIL"}</span></td>
                  </tr>
                  <tr>
                    <td>First Language</td>
                    <td>{student.s1_first_lang}</td>
                    <td>100</td>
                    <td><span className={getBadgeClass(student.s1_first_lang)}>{student.s1_first_lang >= 35 ? "PASS" : "FAIL"}</span></td>
                  </tr>
                  {/* Total Row - Fixed Percentage Display */}
                  <tr style={{ fontWeight: 'bold', backgroundColor: '#f9f9f9' }}>
                    <td>TOTAL</td>
                    <td>{student.s1_total}</td>
                    <td>500</td>
                    <td>{totalPercent}%</td>
                  </tr>
                </tbody>
              </table>
            </div>
        </div>

        {/* Downloads Table */}
        <div className="table-container" style={{ marginTop: '30px' }}>
            <h3 className="table-title" style={{ backgroundColor: '#2E7D32' }}>Student Documents & Downloads</h3>
            
            <div style={{ overflowX: 'auto' }}>
                <table className="student-table">
                    <thead>
                        <tr>
                            <th style={{width: '60px', textAlign:'center'}}>#</th>
                            <th>Document Name</th>
                            <th>Category</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td style={{textAlign:'center'}}>1</td>
                            <td>Progress Report Card</td>
                            <td>Academic</td>
                            <td>
                                <button className="save-btn" onClick={() => openLink(student.progress_report_pdf)}>
                                    View PDF
                                </button>
                            </td>
                        </tr>
                        <tr>
                            <td style={{textAlign:'center'}}>2</td>
                            <td>Fee Receipt</td>
                            <td>Financial</td>
                            <td>
                                <button className="save-btn" onClick={() => openLink(student.fees_pdf)}>
                                    View PDF
                                </button>
                            </td>
                        </tr>
                        <tr>
                            <td style={{textAlign:'center'}}>3</td>
                            <td>Weekly Test Papers</td>
                            <td>Academic</td>
                            <td>
                                <button className="save-btn" onClick={() => openLink(student.weekly_test_pdf)}>
                                    View PDF
                                </button>
                            </td>
                        </tr>
                        <tr>
                            <td style={{textAlign:'center'}}>4</td>
                            <td>Class Timetable</td>
                            <td>Schedule</td>
                            <td>
                                <button className="save-btn" onClick={() => openLink(student.timetable_pdf)}>
                                    View PDF
                                </button>
                            </td>
                        </tr>
                        <tr>
                            <td style={{textAlign:'center'}}>5</td>
                            <td>Exam Schedule</td>
                            <td>Schedule</td>
                            <td>
                                <button className="save-btn" onClick={() => openLink(student.exams_pdf)}>
                                    View PDF
                                </button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>

      </div>
      <Footer />
    </div>
  );
};

export default DashboardParent;