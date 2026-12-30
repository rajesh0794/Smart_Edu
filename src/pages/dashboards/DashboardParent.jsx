import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Papa from 'papaparse';
import { useAuth } from '../../hooks/useAuth';
import { PARENT_DATA_CSV, normalizeSheetRow } from '../../config/sheets';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import './dashboardParent.css';

const DashboardParent = () => {
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { user, loading: authLoading, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      navigate('/login', { replace: true });
      return;
    }

    let cancelled = false;

    const fetchStudentData = async (email) => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(PARENT_DATA_CSV);
        if (!response.ok) {
          throw new Error(`Failed to fetch student data (HTTP ${response.status}).`);
        }

        const csvText = await response.text();
        if (cancelled) return;

        Papa.parse(csvText, {
          header: true,
          skipEmptyLines: true,
          complete: (results) => {
            if (cancelled) return;
            const cleanData = results.data.map(normalizeSheetRow);
            const foundStudent = cleanData.find(
              (row) =>
                row.parent_email &&
                row.parent_email.toLowerCase() === email.trim().toLowerCase()
            );

            if (foundStudent) {
              setStudent(foundStudent);
            } else {
              setError(`No student record found for ${email}.`);
            }
            setLoading(false);
          },
          error: (err) => {
            if (cancelled) return;
            console.error('CSV Parse Error:', err);
            setError('Data processing failed. Please try again later.');
            setLoading(false);
          },
        });
      } catch (err) {
        if (cancelled) return;
        console.error('Fetch Error:', err);
        setError('Network error while loading student profile. Please check your connection.');
        setLoading(false);
      }
    };

    fetchStudentData(user.email || '');
    return () => {
      cancelled = true;
    };
  }, [user, authLoading, navigate]);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const openLink = (url) => {
    if (url && /^https?:\/\//i.test(url)) {
      window.open(url, '_blank', 'noopener,noreferrer');
    } else {
      alert('Document pending upload.');
    }
  };

  const parseMark = (marks) => {
    if (marks === undefined || marks === null || marks === '') return null;
    const num = Number(marks);
    return Number.isNaN(num) ? null : num;
  };

  const renderResultBadge = (marks) => {
    const num = parseMark(marks);
    if (num === null) return <span className="status-badge pending">N/A</span>;
    return (
      <span className={num >= 35 ? 'status-badge present' : 'status-badge absent'}>
        {num >= 35 ? 'Pass' : 'Fail'}
      </span>
    );
  };

  const formatPercentage = (val) => {
    if (val === undefined || val === null || val === '') return '0%';
    if (String(val).includes('%')) return String(val).trim();
    const num = parseFloat(val);
    if (Number.isNaN(num)) return '0%';
    if (num > 0 && num < 1) return `${(num * 100).toFixed(1)}%`;
    return `${num.toFixed(1)}%`;
  };

  if (authLoading || loading) {
    return (
      <div className="page-wrapper parent-portal">
        <Navbar />
        <div className="loading-screen">
          <LoadingSpinner message="Loading Student Profile..." />
        </div>
        <Footer />
      </div>
    );
  }

  if (error || !student) {
    return (
      <div className="page-wrapper parent-portal">
        <Navbar />
        <div className="teacher-dash-wrapper" style={{ textAlign: 'center', marginTop: '60px' }}>
          <div className="error-panel">
            <h2 style={{ color: '#d32f2f', marginTop: 0 }}>Access Error</h2>
            <p>{error || 'Unknown Error'}</p>
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', marginTop: '20px' }}>
              <button type="button" className="back-nav-btn" onClick={() => navigate('/')}>
                Go Home
              </button>
              <button type="button" className="logout-pill-btn" onClick={handleLogout}>
                Sign Out
              </button>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const daysPresent = Number(student.days_present) || 0;
  const totalWorkingDays = Number(student.total_working_days) || 0;
  const attendancePercent =
    totalWorkingDays > 0 ? Math.round((daysPresent / totalWorkingDays) * 100) : 0;

  // Support both live sheet headers and students.csv headers
  const weeklyPdf = student.weekly_test_pdf || student.weekly_marks_pdf;
  const examsPdf = student.exams_pdf || student.exam_schedule_pdf;
  const assignmentsPdf = student.pdf_assignments || student.assignment_pdf;

  const semester1Rows = [
    { label: 'English', marks: student.s1_eng },
    { label: 'Mathematics', marks: student.s1_math },
    { label: 'Science', marks: student.s1_science },
    { label: 'Social Studies', marks: student.s1_social },
    { label: 'First Language', marks: student.s1_first_lang },
  ];

  const semester2Rows = [
    { label: 'English', marks: student.s2_eng },
    { label: 'Mathematics', marks: student.s2_math },
    { label: 'Science', marks: student.s2_science },
    { label: 'Social Studies', marks: student.s2_social },
    { label: 'First Language', marks: student.s2_first_lang },
  ];

  const downloadItems = [
    { label: 'Report Card', desc: 'Download PDF', icon: '📄', color: 'border-blue', url: student.progress_report_pdf },
    { label: 'Fee Structure', desc: 'View Receipt', icon: '💳', color: 'border-orange', url: student.fees_pdf },
    { label: 'Weekly Tests', desc: 'View Answer Sheets', icon: '📝', color: 'border-green', url: weeklyPdf },
    { label: 'Timetable', desc: 'Class Schedule', icon: '📅', color: 'border-yellow', url: student.timetable_pdf },
    { label: 'Exam Dates', desc: 'Download Syllabus', icon: '📢', color: 'border-red', url: examsPdf },
    { label: 'Attendance Sheet', desc: 'View Full Record', icon: '✅', color: 'border-green', url: student.attendance_pdf },
    { label: 'Assignments', desc: 'Homework PDFs', icon: '📚', color: 'border-blue', url: assignmentsPdf },
  ];

  return (
    <div className="page-wrapper parent-portal">
      <Navbar />

      <div className="teacher-dash-wrapper">
        <div className="dash-header-row">
          <button type="button" className="back-nav-btn" onClick={() => navigate('/')}>
            <span>‹</span> Home
          </button>
          <div className="dash-pill-title">Parent Portal</div>
          <button type="button" className="logout-pill-btn" onClick={handleLogout}>
            Sign Out
          </button>
        </div>

        <div className="edu-banner teacher-banner">
          <div className="banner-inner">
            <h1>Welcome to SmartEdu</h1>
            <h2 className="edu-logo-text">
              Student: <span>{student.student_name}</span>
            </h2>
          </div>
        </div>

        <div className="profile-stats-container">
          <div className="teacher-profile-box border-blue">
            <div className="teacher-avatar" style={{ backgroundColor: '#e3f2fd', color: '#1565c0' }}>
              🎓
            </div>
            <h3>{student.student_name}</h3>
            <p>
              Reg No: {student.reg_no || '—'} | {student.class_section || '—'}
            </p>
          </div>

          <div className="teacher-profile-box border-green">
            <div className="teacher-avatar" style={{ backgroundColor: '#e8f5e9', color: '#2e7d32' }}>
              👩‍🏫
            </div>
            <h3>In-Charge: {student.class_teacher || '—'}</h3>
            <p>📞 {student.teacher_phone || 'Not listed'}</p>
            {student.teacher_phone && (
              <button
                type="button"
                onClick={() => window.open(`tel:${student.teacher_phone}`, '_self')}
                className="call-teacher-btn"
              >
                Call Teacher
              </button>
            )}
          </div>

          <div className="stat-card border-yellow">
            <h4>Attendance</h4>
            <h2>{attendancePercent}%</h2>
            <p style={{ fontSize: '0.8rem', color: '#666', margin: 0 }}>
              ({daysPresent}/{totalWorkingDays} Days Present)
            </p>
          </div>
        </div>

        <div className="dashboard-grid">
          <div style={{ width: '100%' }}>
            <h3 className="section-title-blue">SUMMATIVE ASSESSMENT 1 (Semester 1)</h3>
            <div className="table-container">
              <table className="student-table">
                <thead>
                  <tr>
                    <th>Subject</th>
                    <th>Marks Obtained</th>
                    <th>Result</th>
                  </tr>
                </thead>
                <tbody>
                  {semester1Rows.map((row) => (
                    <tr key={row.label}>
                      <td>{row.label}</td>
                      <td>{row.marks || '—'}</td>
                      <td>{renderResultBadge(row.marks)}</td>
                    </tr>
                  ))}
                  <tr style={{ backgroundColor: '#e3f2fd', fontWeight: 'bold' }}>
                    <td>TOTAL</td>
                    <td>{student.s1_total || '0'} / 500</td>
                    <td>{formatPercentage(student.s1_percent)}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="dashboard-grid" style={{ marginTop: '30px' }}>
          <div style={{ width: '100%' }}>
            <h3
              className="section-title-blue"
              style={{ borderLeftColor: '#ff9800', color: '#e65100' }}
            >
              SUMMATIVE ASSESSMENT 2 (Semester 2)
            </h3>
            <div className="table-container">
              <table className="student-table">
                <thead>
                  <tr>
                    <th>Subject</th>
                    <th>Marks Obtained</th>
                    <th>Result</th>
                  </tr>
                </thead>
                <tbody>
                  {semester2Rows.map((row) => (
                    <tr key={row.label}>
                      <td>{row.label}</td>
                      <td>{row.marks || '—'}</td>
                      <td>{renderResultBadge(row.marks)}</td>
                    </tr>
                  ))}
                  <tr style={{ backgroundColor: '#fff3e0', fontWeight: 'bold' }}>
                    <td>TOTAL</td>
                    <td>{student.s2_total || '0'} / 500</td>
                    <td>{formatPercentage(student.s2_percent)}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div style={{ marginTop: '40px' }}>
          <h3
            className="section-title-blue"
            style={{ borderLeftColor: '#2e7d32', color: '#2e7d32' }}
          >
            📂 DOWNLOADS &amp; REPORTS
          </h3>
          <div className="links-grid">
            {downloadItems.map((item) => (
              <button
                type="button"
                key={item.label}
                onClick={() => openLink(item.url)}
                className={`link-card ${item.color}`}
              >
                <div className="link-icon">{item.icon}</div>
                <div className="link-info" style={{ textAlign: 'left' }}>
                  <h5>{item.label}</h5>
                  <p>{item.url ? item.desc : 'Pending Upload'}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default DashboardParent;
