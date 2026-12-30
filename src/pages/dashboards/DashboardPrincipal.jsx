import React, { useEffect, useState } from 'react';
import { Route, Routes, Navigate } from 'react-router-dom';
import { collection, getDocs } from 'firebase/firestore';
import Papa from 'papaparse';
import { db } from '../../firebase/config';
import { PARENT_DATA_CSV, normalizeSheetRow } from '../../config/sheets';
import Sidebar from '../../components/layout/Sidebar';
import StatTile from '../../components/ui/StatTile';
import Card from '../../components/ui/Card';
import EmptyState from '../../components/common/EmptyState';

const PrincipalOverview = ({ avgAttendance, studentCount, teacherCount, topClass }) => (
  <>
    <h1 style={{ marginBottom: '1.5rem', color: '#1F2937' }}>Principal&apos;s Overview</h1>

    <div style={{ display: 'flex', gap: '1.25rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
      <StatTile title="Avg Attendance" value={avgAttendance} color="#4CAF50" icon="✅" />
      <StatTile title="Total Students" value={studentCount} color="#2196F3" icon="🎓" />
      <StatTile title="Teachers" value={teacherCount} color="#FF9800" icon="👩‍🏫" />
      <StatTile title="Top Class" value={topClass} color="#004AAD" icon="🏆" />
    </div>

    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
      <Card title="School Snapshot">
        <p style={{ margin: '0 0 8px 0', color: '#374151' }}>
          Live attendance and student metrics are synced from the published school data sheet.
        </p>
        <p style={{ margin: 0, color: '#6B7280', fontSize: '0.9rem' }}>
          Use the Staff Directory and Reports tabs in the menu to inspect teachers and class performance.
        </p>
      </Card>
      <Card title="Staff Notices">
        <ul style={{ margin: 0, paddingLeft: '18px', color: '#374151', lineHeight: 1.8 }}>
          <li>Weekly review meeting scheduled for Friday at 3:00 PM.</li>
          <li>Monthly attendance registers due by the 30th.</li>
          <li>Parent-teacher feedback session preparation underway.</li>
        </ul>
      </Card>
    </div>
  </>
);

const PrincipalTeachers = ({ teachers }) => (
  <>
    <h1 style={{ marginBottom: '1.5rem', color: '#1F2937' }}>Staff Directory</h1>
    <Card title={`Teachers (${teachers.length})`}>
      {teachers.length === 0 ? (
        <EmptyState
          title="No Teacher Profiles Loaded"
          description="Teacher profiles from the Firestore 'teachers' collection will appear here."
          icon="👩‍🏫"
        />
      ) : (
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ textAlign: 'left', borderBottom: '1px solid #E5E7EB' }}>
                <th style={{ padding: '10px' }}>Name</th>
                <th style={{ padding: '10px' }}>Email</th>
                <th style={{ padding: '10px' }}>Class In-Charge</th>
                <th style={{ padding: '10px' }}>Subject</th>
              </tr>
            </thead>
            <tbody>
              {teachers.map((t) => (
                <tr key={t.id} style={{ borderBottom: '1px solid #F3F4F6' }}>
                  <td style={{ padding: '10px' }}>{t.name || '—'}</td>
                  <td style={{ padding: '10px' }}>{t.email || t.id}</td>
                  <td style={{ padding: '10px' }}>{t.classIncharge || '—'}</td>
                  <td style={{ padding: '10px' }}>{t.subject || '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Card>
  </>
);

const PrincipalReports = ({ students }) => (
  <>
    <h1 style={{ marginBottom: '1.5rem', color: '#1F2937' }}>Academic &amp; Attendance Reports</h1>
    <Card title={`Student Summary (${students.length})`}>
      {students.length === 0 ? (
        <EmptyState
          title="No Student Reports Available"
          description="Reports from the published school sheet could not be loaded."
          icon="📈"
        />
      ) : (
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ textAlign: 'left', borderBottom: '1px solid #E5E7EB' }}>
                <th style={{ padding: '10px' }}>Student</th>
                <th style={{ padding: '10px' }}>Class</th>
                <th style={{ padding: '10px' }}>Teacher</th>
                <th style={{ padding: '10px' }}>Attendance</th>
                <th style={{ padding: '10px' }}>Sem 1</th>
                <th style={{ padding: '10px' }}>Sem 2</th>
              </tr>
            </thead>
            <tbody>
              {students.slice(0, 50).map((s, idx) => (
                <tr key={s.reg_no || idx} style={{ borderBottom: '1px solid #F3F4F6' }}>
                  <td style={{ padding: '10px' }}>{s.student_name || '—'}</td>
                  <td style={{ padding: '10px' }}>{s.class_section || '—'}</td>
                  <td style={{ padding: '10px' }}>{s.class_teacher || '—'}</td>
                  <td style={{ padding: '10px' }}>
                    {Number(s.total_working_days) > 0
                      ? `${Math.round((Number(s.days_present) / Number(s.total_working_days)) * 100)}%`
                      : '—'}
                  </td>
                  <td style={{ padding: '10px' }}>{s.s1_percent || '—'}</td>
                  <td style={{ padding: '10px' }}>{s.s2_percent || '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Card>
  </>
);

const DashboardPrincipal = () => {
  const [teachers, setTeachers] = useState([]);
  const [students, setStudents] = useState([]);

  useEffect(() => {
    const loadData = async () => {
      try {
        const snap = await getDocs(collection(db, 'teachers'));
        setTeachers(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
      } catch (err) {
        console.warn('Could not load teachers:', err);
      }

      try {
        const res = await fetch(PARENT_DATA_CSV);
        if (!res.ok) return;
        const text = await res.text();
        Papa.parse(text, {
          header: true,
          skipEmptyLines: true,
          complete: (results) => {
            setStudents(results.data.map(normalizeSheetRow).filter((r) => r.student_name));
          },
        });
      } catch (err) {
        console.warn('Could not load student CSV:', err);
      }
    };
    loadData();
  }, []);

  const validAttendance = students.filter((s) => Number(s.total_working_days) > 0);
  const avgAttendance =
    validAttendance.length > 0
      ? `${Math.round(
          validAttendance.reduce(
            (sum, s) => sum + (Number(s.days_present) / Number(s.total_working_days)) * 100,
            0
          ) / validAttendance.length
        )}%`
      : '—';

  const classScores = {};
  students.forEach((s) => {
    const cls = s.class_section;
    const score = parseFloat(String(s.s2_percent || s.s1_percent || '').replace('%', ''));
    if (!cls || Number.isNaN(score)) return;
    if (!classScores[cls]) classScores[cls] = { sum: 0, count: 0 };
    classScores[cls].sum += score;
    classScores[cls].count += 1;
  });

  const topClass =
    Object.entries(classScores).sort(
      (a, b) => b[1].sum / b[1].count - a[1].sum / a[1].count
    )[0]?.[0] || '—';

  return (
    <div className="admin-dash-layout">
      <Sidebar role="principal" />

      <main className="admin-dash-main">
        <Routes>
          <Route index element={<Navigate to="/principal/dashboard" replace />} />
          <Route
            path="dashboard"
            element={
              <PrincipalOverview
                avgAttendance={avgAttendance}
                studentCount={students.length}
                teacherCount={teachers.length}
                topClass={topClass}
              />
            }
          />
          <Route path="teachers" element={<PrincipalTeachers teachers={teachers} />} />
          <Route path="reports" element={<PrincipalReports students={students} />} />
          <Route path="*" element={<Navigate to="/principal/dashboard" replace />} />
        </Routes>
      </main>
    </div>
  );
};

export default DashboardPrincipal;
