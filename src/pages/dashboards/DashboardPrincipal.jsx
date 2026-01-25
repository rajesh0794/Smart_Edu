import React from 'react';
import Sidebar from '../../components/layout/Sidebar';
import StatTile from '../../components/ui/StatTile';
import Card from '../../components/ui/Card';

const DashboardPrincipal = () => {
  return (
    <div style={{ display: 'flex', background: '#F9FAFB', minHeight: '100vh' }}>
      <Sidebar role="principal" />
      
      <main style={{ marginLeft: '260px', padding: '2rem', width: '100%' }}>
        <h1 style={{ marginBottom: '2rem', color: '#333' }}>Principal's Overview</h1>
        
        <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '2rem' }}>
          <StatTile title="Avg Attendance" value="94%" color="#4CAF50" />
          <StatTile title="Upcoming Events" value="3" color="#FF9800" />
          <StatTile title="Top Class" value="X-A" color="#2196F3" />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
          <Card title="Attendance Trends">
            <div style={{ height: '200px', background: '#eee', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#888' }}>
              [Chart Placeholder]
            </div>
          </Card>
          <Card title="Staff Notices">
             <p>Meeting scheduled for Friday at 3 PM.</p>
             <p>Submit monthly reports by 30th.</p>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default DashboardPrincipal;