import React, { useEffect, useMemo, useState } from 'react';
import { doc, getDoc } from 'firebase/firestore';
import { useNavigate } from 'react-router-dom';
import Papa from 'papaparse';
import { db } from '../../firebase/config';
import { useAuth } from '../../hooks/useAuth';
import { PARENT_DATA_CSV, TEACHER_SHEETS_CONFIG, normalizeSheetRow } from '../../config/sheets';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import './dashboardTeacher.css';

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

const getCsvUrl = (sheetUrl) => {
  if (!sheetUrl) return null;
  return sheetUrl.replace(/\/edit.*$/, '/export?format=csv&gid=1177191618');
};

const normalizeTeacherName = (name) =>
  String(name || '')
    .toLowerCase()
    .replace(/\b(mrs|mr|ms|dr)\.?\s*/g, '')
    .replace(/[^a-z0-9]/g, '');

const DashboardTeacher = () => {
  const { user, loading: authLoading, logout } = useAuth();
  const [teacher, setTeacher] = useState(null);
  const [students, setStudents] = useState([]);
  const [studentCount, setStudentCount] = useState(0);
  const [myConfig, setMyConfig] = useState(null);
  const [sheetNotice, setSheetNotice] = useState('');
  const [showStudentsModal, setShowStudentsModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [calendarDate, setCalendarDate] = useState(() => new Date());
  const navigate = useNavigate();

  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      navigate('/login', { replace: true });
      return;
    }

    let cancelled = false;

    const loadFallbackFromMasterCsv = async (teacherProfile) => {
      try {
        const res = await fetch(PARENT_DATA_CSV);
        if (!res.ok) return;
        const text = await res.text();
        if (cancelled) return;

        Papa.parse(text, {
          header: true,
          skipEmptyLines: true,
          complete: (results) => {
            if (cancelled) return;
            const rows = results.data.map(normalizeSheetRow);
            const targetName = normalizeTeacherName(teacherProfile?.name);
            const targetClass = String(teacherProfile?.classIncharge || '').trim().toLowerCase();

            const matched = rows.filter((row) => {
              const rowTeacher = normalizeTeacherName(row.class_teacher);
              const rowClass = String(row.class_section || '').trim().toLowerCase();
              if (targetName && rowTeacher && (rowTeacher.includes(targetName) || targetName.includes(rowTeacher))) {
                return true;
              }
              if (targetClass && rowClass && rowClass.startsWith(targetClass)) {
                return true;
              }
              return false;
            });

            if (matched.length > 0) {
              setStudents(matched);
              setStudentCount(matched.length);
              setSheetNotice('Showing student count from published school records.');
            } else {
              setStudents([]);
              setStudentCount(0);
              setSheetNotice('Attendance sheet requires Google Sheets sharing access to sync live counts.');
            }
          },
        });
      } catch (err) {
        console.error('Master CSV fallback error:', err);
        setSheetNotice('Could not sync student count right now.');
      }
    };

    const initDashboard = async () => {
      setLoading(true);
      setSheetNotice('');
      try {
        let profileData = {
          name: user.displayName || 'Teacher',
          email: user.email || '',
          classIncharge: '',
          subject: '',
        };

        if (user.email) {
          const teacherSnap = await getDoc(doc(db, 'teachers', user.email));
          if (teacherSnap.exists()) {
            profileData = { ...profileData, ...teacherSnap.data() };
          }
        }

        if (cancelled) return;
        setTeacher(profileData);

        const config = TEACHER_SHEETS_CONFIG.find(
          (c) => c.email.toLowerCase() === (user.email || '').toLowerCase()
        );
        setMyConfig(config || null);

        let loadedFromPrivateSheet = false;
        if (config?.sheetUrl) {
          const csvLink = getCsvUrl(config.sheetUrl);
          try {
            const response = await fetch(csvLink);
            if (response.ok) {
              const csvText = await response.text();
              if (!csvText.trim().startsWith('<')) {
                await new Promise((resolve) => {
                  Papa.parse(csvText, {
                    header: true,
                    beforeFirstChunk: (chunk) => {
                      const lines = chunk.split('\n');
                      const headerIndex = lines.findIndex((l) =>
                        l.toUpperCase().includes('STUDENT NAME')
                      );
                      return headerIndex === -1 ? chunk : lines.slice(headerIndex).join('\n');
                    },
                    complete: (results) => {
                      const valid = results.data.filter(
                        (r) => r['STUDENT NAME'] && String(r['STUDENT NAME']).trim() !== ''
                      );
                      if (!cancelled) {
                        setStudentCount(valid.length);
                      }
                      loadedFromPrivateSheet = true;
                      resolve();
                    },
                    error: () => resolve(),
                  });
                });
              }
            }
          } catch (csvErr) {
            console.warn('Private teacher sheet fetch unavailable:', csvErr);
          }
        }

        if (!loadedFromPrivateSheet && !cancelled) {
          await loadFallbackFromMasterCsv(profileData);
        }
      } catch (err) {
        console.error('Teacher Dashboard Error:', err);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    initDashboard();
    return () => {
      cancelled = true;
    };
  }, [user, authLoading, navigate]);

  const calendarDays = useMemo(() => {
    const year = calendarDate.getFullYear();
    const month = calendarDate.getMonth();
    const firstDay = new Date(year, month, 1).getDay(); // 0=Sun
    const offset = (firstDay + 6) % 7; // Convert to Mon=0
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const cells = [];
    for (let i = 0; i < offset; i += 1) cells.push(null);
    for (let d = 1; d <= daysInMonth; d += 1) cells.push(d);
    return cells;
  }, [calendarDate]);

  const today = new Date();
  const isToday = (day) =>
    day &&
    day === today.getDate() &&
    calendarDate.getMonth() === today.getMonth() &&
    calendarDate.getFullYear() === today.getFullYear();

  const changeMonth = (delta) => {
    setCalendarDate((prev) => new Date(prev.getFullYear(), prev.getMonth() + delta, 1));
  };

  const handleOpenSheet = () => {
    if (myConfig?.sheetUrl) {
      window.open(myConfig.sheetUrl, '_blank', 'noopener,noreferrer');
    } else {
      alert('No attendance sheet linked for this account.');
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  if (authLoading || loading) {
    return (
      <div className="page-wrapper teacher-portal">
        <Navbar />
        <div className="loading-screen">
          <LoadingSpinner message="Loading Teacher Dashboard..." />
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="page-wrapper teacher-portal">
      <Navbar />

      <div className="teacher-dash-wrapper">
        <div className="edu-banner">
          <div className="banner-inner">
            <h1>
              Improve, and <br /> Succeed Smarter
            </h1>
            <h2 className="edu-logo-text">
              with <span>SmartEdu.</span>
            </h2>
            <button
              type="button"
              className="learn-btn"
              onClick={() => navigate('/about')}
            >
              Learn More
            </button>
          </div>
        </div>

        <div className="dash-header-row">
          <button type="button" className="back-nav-btn" onClick={() => navigate('/')}>
            <span>‹</span> Home
          </button>
          <div className="dash-pill-title">Teacher Dashboard</div>
          <button type="button" className="logout-pill-btn" onClick={handleLogout}>
            Sign Out
          </button>
        </div>

        <div className="profile-stats-container">
          <div className="teacher-profile-box">
            <div className="teacher-avatar">
              <svg viewBox="0 0 24 24" fill="#888">
                <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
              </svg>
            </div>
            <h3>{teacher?.name || 'Teacher'}</h3>
            <p>{teacher?.email}</p>
            {(teacher?.classIncharge || teacher?.subject) && (
              <p style={{ color: '#2e7d32', fontWeight: 600, marginTop: '4px' }}>
                {[teacher.classIncharge && `Class ${teacher.classIncharge}`, teacher.subject]
                  .filter(Boolean)
                  .join(' • ')}
              </p>
            )}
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

        {sheetNotice && (
          <div className="sheet-notice" role="status">
            ℹ️ {sheetNotice}
          </div>
        )}

        <div className="dashboard-grid">
          <div className="schedule-section">
            <h3 className="section-title-blue">WEEKLY COURSE SCHEDULE</h3>
            <div className="schedule-table-wrap">
              <table className="sched-table">
                <thead>
                  <tr>
                    <th>Time</th>
                    <th>Mon</th>
                    <th>Tue</th>
                    <th className="active">Wed</th>
                    <th>Thu</th>
                    <th>Fri</th>
                    <th>Sat</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="time-cell">09:30 – 11:20</td>
                    <td><span className="sched-pill pink">7th Class</span></td>
                    <td />
                    <td><span className="sched-pill pink">7th Class</span></td>
                    <td />
                    <td />
                    <td />
                  </tr>
                  <tr>
                    <td className="time-cell">11:30 – 12:30</td>
                    <td />
                    <td><span className="sched-pill purple">4th Class</span></td>
                    <td><span className="sched-pill purple-light">6th Class</span></td>
                    <td><span className="sched-pill purple">4th Class</span></td>
                    <td />
                    <td />
                  </tr>
                  <tr>
                    <td className="time-cell">12:40 – 13:40</td>
                    <td />
                    <td />
                    <td />
                    <td><span className="sched-pill yellow">10th Class</span></td>
                    <td><span className="sched-pill yellow">10th Class</span></td>
                    <td />
                  </tr>
                  <tr>
                    <td className="time-cell">14:00 – 15:00</td>
                    <td><span className="sched-pill cyan">9th Class</span></td>
                    <td><span className="sched-pill cyan">9th Class</span></td>
                    <td />
                    <td />
                    <td><span className="sched-pill cyan">9th Class</span></td>
                    <td />
                  </tr>
                  <tr>
                    <td className="time-cell">15:00 – 16:00</td>
                    <td />
                    <td />
                    <td />
                    <td><span className="sched-pill orange">8th Class</span></td>
                    <td><span className="sched-pill orange">8th Class</span></td>
                    <td><span className="sched-pill purple-light">Review</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="calendar-events-section">
            <div className="mini-calendar">
              <h4>Calendar</h4>
              <div className="cal-header">
                <button
                  type="button"
                  className="cal-nav-btn"
                  aria-label="Previous month"
                  onClick={() => changeMonth(-1)}
                >
                  ←
                </button>
                <span>
                  {MONTH_NAMES[calendarDate.getMonth()]} {calendarDate.getFullYear()}
                </span>
                <button
                  type="button"
                  className="cal-nav-btn"
                  aria-label="Next month"
                  onClick={() => changeMonth(1)}
                >
                  →
                </button>
              </div>
              <div className="cal-grid">
                <span className="day-name">Mon</span>
                <span className="day-name">Tue</span>
                <span className="day-name">Wed</span>
                <span className="day-name">Thu</span>
                <span className="day-name">Fri</span>
                <span className="day-name">Sat</span>
                <span className="day-name">Sun</span>
                {calendarDays.map((day, idx) => (
                  <span
                    key={`${idx}-${day ?? 'empty'}`}
                    className={isToday(day) ? 'cal-today' : undefined}
                  >
                    {day ?? ''}
                  </span>
                ))}
              </div>
            </div>

            <div className="events-box">
              <h4>Upcoming School Events</h4>
              <p className="sub-date">Academic Year 2025 – 2026</p>
              <div className="event-item border-red">
                <div className="evt-icon">🔴</div>
                <div className="evt-info">
                  <h5>Ugadi Celebration</h5>
                  <p>Cultural Assembly &amp; Activities</p>
                </div>
              </div>
              <div className="event-item border-green">
                <div className="evt-icon">🟢</div>
                <div className="evt-info">
                  <h5>Unit Assessments</h5>
                  <p>Check Academic Calendar for dates</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="exams-header">
          <span className="icon">📄</span> Exam Dates
        </div>

        <div className="exam-card border-left-red">
          <div className="card-title">WEEKLY TESTS</div>
          <table className="exam-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Test Type</th>
                <th>Subjects</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>06-07-2025</td>
                <td>Weekly test</td>
                <td>English</td>
              </tr>
              <tr>
                <td>07-06-2025</td>
                <td>Weekly test</td>
                <td>Mathematics</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="bottom-links-grid">
          <div className="homework-section">
            <h4>✅ Homework Update Weekly</h4>
            <ul>
              <li>
                <span className="dot" style={{ backgroundColor: '#fbc02d' }} /> English{' '}
                <span className="chk">✔</span>
              </li>
              <li>
                <span className="dot" style={{ backgroundColor: '#1976d2' }} /> Mathematics{' '}
                <span className="chk">✔</span>
              </li>
              <li>
                <span className="dot" style={{ backgroundColor: '#43a047' }} /> First Language{' '}
                <span className="chk">✔</span>
              </li>
              <li>
                <span className="dot" style={{ backgroundColor: '#e53935' }} /> Science{' '}
                <span className="chk">✔</span>
              </li>
            </ul>
          </div>

          <div className="links-section">
            <ul>
              <li>
                <button
                  type="button"
                  onClick={handleOpenSheet}
                  className="teacher-action-link primary"
                >
                  🔴 Daily Attendance Sheet (Open ↗)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setShowStudentsModal((prev) => !prev)}
                  className="teacher-action-link"
                >
                  📋 {showStudentsModal ? 'Hide' : 'View'} Students Details ({studentCount})
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/calendar')}
                  className="teacher-action-link"
                >
                  📅 Academic Calendar
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/contact')}
                  className="teacher-action-link"
                >
                  📞 Contact Administration
                </button>
              </li>
            </ul>
          </div>
        </div>

        {showStudentsModal && (
          <div className="exam-card border-left-green mt-30" style={{ overflowX: 'auto' }}>
            <div className="card-title">CLASS STUDENTS</div>
            {students.length === 0 ? (
              <p style={{ textAlign: 'center', color: '#666' }}>
                No student rows loaded from the public sheet for this teacher yet.
              </p>
            ) : (
              <table className="exam-table">
                <thead>
                  <tr>
                    <th>Reg No</th>
                    <th>Student Name</th>
                    <th>Class</th>
                    <th>Attendance</th>
                    <th>Parent Email</th>
                  </tr>
                </thead>
                <tbody>
                  {students.map((s, idx) => (
                    <tr key={s.reg_no || idx}>
                      <td>{s.reg_no || '—'}</td>
                      <td>{s.student_name || '—'}</td>
                      <td>{s.class_section || '—'}</td>
                      <td>
                        {s.days_present || 0}/{s.total_working_days || 0}
                      </td>
                      <td>{s.parent_email || '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
};

export default DashboardTeacher;
