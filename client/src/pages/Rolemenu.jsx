import React, { useState } from 'react';

export default function RoleMenu() {
  const [role, setRole] = useState('citizen'); // Default role

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', padding: '2rem' }}>
      <h2>Current Role: <span style={{ color: '#007acc' }}>{role}</span></h2>

      <div style={{ marginTop: '1rem', border: '1px solid #ccc', padding: '1rem', borderRadius: '8px' }}>
        <h3>🔒 Role-Based Menu</h3>
        {role === 'citizen' && <p>👤 My Profile</p>}
        {role === 'officer' && <p>📄 Reports</p>}
        {role === 'admin' && (
          <>
            <p>👥 Manage Users</p>
            <p>🔧 Manage Roles</p>
            <p>📄 Reports</p>
          </>
        )}
      </div>

      <div style={{ marginTop: '2rem' }}>
        <button onClick={() => setRole('citizen')} style={btnStyle}>Set Citizen</button>
        <button onClick={() => setRole('officer')} style={btnStyle}>Set Officer</button>
        <button onClick={() => setRole('admin')} style={btnStyle}>Set Admin</button>
      </div>
    </div>
  );
}

const btnStyle = {
  marginRight: '1rem',
  padding: '0.5rem 1rem',
  backgroundColor: '#007acc',
  color: '#fff',
  border: 'none',
  borderRadius: '4px',
  cursor: 'pointer'
};
