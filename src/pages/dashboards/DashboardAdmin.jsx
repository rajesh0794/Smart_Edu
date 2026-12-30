import React, { useEffect, useState } from 'react';
import { Route, Routes, Navigate } from 'react-router-dom';
import { collection, getDocs, addDoc, Timestamp } from 'firebase/firestore';
import { db } from '../../firebase/config';
import Sidebar from '../../components/layout/Sidebar';
import StatTile from '../../components/ui/StatTile';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import EmptyState from '../../components/common/EmptyState';

const AdminOverview = ({ stats, users }) => (
  <>
    <h1 style={{ marginBottom: '1.5rem', color: '#1F2937' }}>Admin Dashboard</h1>

    <div style={{ display: 'flex', gap: '1.25rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
      <StatTile title="Total Accounts" value={stats.totalUsers} color="#004AAD" icon="👥" />
      <StatTile title="Students / Parents" value={stats.parents} color="#4CAF50" icon="🎓" />
      <StatTile title="Teachers" value={stats.teachers} color="#F59E0B" icon="👩‍🏫" />
      <StatTile title="Admins & Principal" value={stats.admins} color="#EF4444" icon="🛡️" />
    </div>

    <Card title="Recent User Accounts">
      {users.length === 0 ? (
        <EmptyState
          title="No Users Loaded"
          description="Connect Firestore rules or seed user accounts to view them here."
        />
      ) : (
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ textAlign: 'left', borderBottom: '1px solid #E5E7EB' }}>
                <th style={{ padding: '10px' }}>Name</th>
                <th style={{ padding: '10px' }}>Email</th>
                <th style={{ padding: '10px' }}>Role</th>
              </tr>
            </thead>
            <tbody>
              {users.slice(0, 10).map((u) => (
                <tr key={u.id} style={{ borderBottom: '1px solid #F3F4F6' }}>
                  <td style={{ padding: '10px' }}>{u.name || '—'}</td>
                  <td style={{ padding: '10px' }}>{u.email || '—'}</td>
                  <td style={{ padding: '10px', textTransform: 'capitalize' }}>{u.role || '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Card>
  </>
);

const AdminUsers = ({ users, loading, error }) => (
  <>
    <h1 style={{ marginBottom: '1.5rem', color: '#1F2937' }}>Manage Users</h1>
    <Card title={`All Registered Accounts (${users.length})`}>
      {loading && <p>Loading users...</p>}
      {error && <p style={{ color: '#DC2626' }}>{error}</p>}
      {!loading && users.length === 0 ? (
        <EmptyState
          title="No Users Found"
          description="User accounts from the Firestore 'users' collection will appear here."
        />
      ) : (
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ textAlign: 'left', borderBottom: '1px solid #E5E7EB' }}>
                <th style={{ padding: '10px' }}>Name</th>
                <th style={{ padding: '10px' }}>Email</th>
                <th style={{ padding: '10px' }}>Role</th>
                <th style={{ padding: '10px' }}>Class / Subject</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id} style={{ borderBottom: '1px solid #F3F4F6' }}>
                  <td style={{ padding: '10px' }}>{u.name || '—'}</td>
                  <td style={{ padding: '10px' }}>{u.email || '—'}</td>
                  <td style={{ padding: '10px', textTransform: 'capitalize' }}>{u.role || '—'}</td>
                  <td style={{ padding: '10px' }}>
                    {[u.classAssigned, u.subjectTaught].filter(Boolean).join(' • ') || '—'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Card>
  </>
);

const AdminAnnouncements = () => {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const loadAnnouncements = async () => {
      try {
        const snap = await getDocs(collection(db, 'announcements'));
        setItems(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
      } catch {
        // Collection may not exist yet or rules restrict reading
      }
    };
    loadAnnouncements();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || !body.trim()) return;
    setSaving(true);
    setStatus('');
    try {
      const payload = {
        title: title.trim(),
        body: body.trim(),
        createdAt: Timestamp.now(),
      };
      const docRef = await addDoc(collection(db, 'announcements'), payload);
      setItems((prev) => [{ id: docRef.id, ...payload }, ...prev]);
      setTitle('');
      setBody('');
      setStatus('Announcement published.');
    } catch (err) {
      console.error('Announcement error:', err);
      setStatus('Could not publish announcement. Check Firestore permissions.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <h1 style={{ marginBottom: '1.5rem', color: '#1F2937' }}>Announcements</h1>
      <Card title="Post New Announcement" style={{ marginBottom: '1.5rem' }}>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <input
            type="text"
            placeholder="Announcement Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            style={{ padding: '10px 12px', borderRadius: '8px', border: '1px solid #D1D5DB' }}
          />
          <textarea
            placeholder="Write announcement message..."
            rows={3}
            value={body}
            onChange={(e) => setBody(e.target.value)}
            required
            style={{ padding: '10px 12px', borderRadius: '8px', border: '1px solid #D1D5DB' }}
          />
          <div>
            <Button type="submit" disabled={saving}>
              {saving ? 'Publishing...' : 'Publish'}
            </Button>
          </div>
          {status && <p style={{ margin: 0, fontSize: '0.9rem', color: '#166534' }}>{status}</p>}
        </form>
      </Card>

      <Card title="Published Announcements">
        {items.length === 0 ? (
          <EmptyState
            title="No Announcements Yet"
            description="Posts published above will be displayed here."
            icon="📢"
          />
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {items.map((item) => (
              <div
                key={item.id}
                style={{
                  padding: '14px',
                  borderRadius: '10px',
                  border: '1px solid #E5E7EB',
                  background: '#F9FAFB',
                }}
              >
                <h4 style={{ margin: '0 0 4px 0', color: '#111827' }}>{item.title}</h4>
                <p style={{ margin: 0, color: '#4B5563', fontSize: '0.92rem' }}>{item.body}</p>
              </div>
            ))}
          </div>
        )}
      </Card>
    </>
  );
};

const DashboardAdmin = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadUsers = async () => {
      try {
        const snap = await getDocs(collection(db, 'users'));
        setUsers(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
      } catch (err) {
        console.error('Admin users fetch error:', err);
        setError('Unable to load Firestore users collection. Check security rules.');
      } finally {
        setLoading(false);
      }
    };
    loadUsers();
  }, []);

  const stats = {
    totalUsers: users.length,
    parents: users.filter((u) => u.role === 'parent').length,
    teachers: users.filter((u) => u.role === 'teacher').length,
    admins: users.filter((u) => u.role === 'admin' || u.role === 'principal').length,
  };

  return (
    <div className="admin-dash-layout">
      <Sidebar role="admin" />

      <main className="admin-dash-main">
        <Routes>
          <Route index element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="dashboard" element={<AdminOverview stats={stats} users={users} />} />
          <Route path="users" element={<AdminUsers users={users} loading={loading} error={error} />} />
          <Route path="announcements" element={<AdminAnnouncements />} />
          <Route path="*" element={<Navigate to="/admin/dashboard" replace />} />
        </Routes>
      </main>
    </div>
  );
};

export default DashboardAdmin;
