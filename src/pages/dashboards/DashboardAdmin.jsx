import React from 'react';
import Sidebar from '../../components/layout/Sidebar';
import StatTile from '../../components/ui/StatTile';
import Card from '../../components/ui/Card';

const DashboardAdmin = () => {
  return (
    <div style={{ display: 'flex', background: '#F9FAFB', minHeight: '100vh' }}>
      <Sidebar role="admin" />
      
      <main style={{ marginLeft: '260px', padding: '2rem', width: '100%' }}>
        <h1 style={{ marginBottom: '2rem', color: '#333' }}>Admin Dashboard</h1>
        
        {/* Stats Row */}
        <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
          <StatTile title="Total Students" value="1,240" color="#004AAD" />
          <StatTile title="Teachers" value="85" color="#FFC107" />
          <StatTile title="Pending Requests" value="12" color="#FF5722" />
          <StatTile title="Active Users" value="89%" color="#4CAF50" />
        </div>

        {/* Recent Activity Section */}
        <Card title="Recent User Logins">
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ textAlign: 'left', borderBottom: '1px solid #eee' }}>
                <th style={{ padding: '10px' }}>Name</th>
                <th style={{ padding: '10px' }}>Role</th>
                <th style={{ padding: '10px' }}>Time</th>
              </tr>
            </thead>
            <tbody>
              <tr><td style={{ padding: '10px' }}>John Doe</td><td style={{ padding: '10px' }}>Parent</td><td style={{ padding: '10px' }}>10 mins ago</td></tr>
              <tr><td style={{ padding: '10px' }}>Sarah Smith</td><td style={{ padding: '10px' }}>Teacher</td><td style={{ padding: '10px' }}>1 hour ago</td></tr>
            </tbody>
          </table>
        </Card>
      </main>
    </div>
  );
};

export default DashboardAdmin;