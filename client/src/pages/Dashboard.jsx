import React, { useState } from 'react';

export default function Dashboard() {
  const [role, setRole] = useState('citizen');

  const cardStyle = {
    padding: '1rem',
    marginBottom: '1rem',
    border: '1px solid #ccc',
    borderRadius: '8px',
    backgroundColor: '#f9f9f9',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
  };

  const btnStyle = {
    marginRight: '1rem',
    padding: '0.5rem 1rem',
    backgroundColor: '#007acc',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer'
  };

  return (
    <div style={{ fontFamily: 'Arial', padding: '2rem' }}>
      <h2 style={{ marginBottom: '1rem' }}>Dashboard — Role: <span style={{ color: '#007acc' }}>{role}</span></h2>

      {role === 'citizen' && (
        <div>
          <div style={cardStyle}>
            <h3>📝 Create Request</h3>
            <p>Submit a new service request.</p>
          </div>
          <div style={cardStyle}>
            <h3>📄 My Requests</h3>
            <ul>
              <li>Streetlight repair — Pending</li>
              <li>Water supply issue — Approved</li>
              <li>Garbage pickup — Rejected</li>
            </ul>
          </div>
        </div>
      )}

      {role === 'officer' && (
        <div>
          <div style={cardStyle}>
            <h3>📋 Assigned Requests</h3>
            <ul>
              <li>Streetlight repair — Citizen: A. Kumar</li>
              <li>Road pothole — Citizen: S. Nair</li>
              <li>Drainage issue — Citizen: M. Rahman</li>
            </ul>
          </div>
          <div style={cardStyle}>
            <h3>✅ Approve / ❌ Reject</h3>
            <ul>
              <li>Water supply issue — <strong>Action: Pending</strong></li>
              <li>Park maintenance — <strong>Action: Approved</strong></li>
              <li>Noise complaint — <strong>Action: Rejected</strong></li>
            </ul>
          </div>
        </div>
      )}

      {role === 'admin' && (
        <div>
          <div style={cardStyle}>
            <h3>👥 Manage Users</h3>
            <ul>
              <li>citizen1@example.com — Role: Citizen</li>
              <li>officer1@gov.in — Role: Officer</li>
              <li>admin@gov.in — Role: Admin</li>
            </ul>
          </div>
          <div style={cardStyle}>
            <h3>🔧 Manage Roles</h3>
            <ul>
              <li>Assign Officer to Ward 12</li>
              <li>Promote citizen2@example.com to Officer</li>
              <li>Revoke admin rights from admin2@gov.in</li>
            </ul>
          </div>
        </div>
      )}

      <div style={{ marginTop: '2rem' }}>
        <button onClick={() => setRole('citizen')} style={btnStyle}>Citizen</button>
        <button onClick={() => setRole('officer')} style={btnStyle}>Officer</button>
        <button onClick={() => setRole('admin')} style={btnStyle}>Admin</button>
      </div>
    </div>
  );
}
