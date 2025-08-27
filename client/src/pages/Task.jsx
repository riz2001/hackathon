import React, { useState } from 'react';

export default function RoleMenu() {
  const [role, setRole] = useState('citizen');
  const [route, setRoute] = useState('');

  const renderMenu = () => {
    switch (role) {
      case 'citizen':
        return <p>👤 My Profile</p>;
      case 'officer':
        return <p>📄 Reports</p>;
      case 'admin':
        return (
          <>
            <p>👥 Manage Users</p>
            <p>🔧 Manage Roles</p>
            <p>📄 Reports</p>
          </>
        );
      default:
        return null;
    }
  };

  const simulateRouteAccess = () => {
    if (route === '/admin/users' && role !== 'admin') {
      return <p style={{ color: 'red' }}>🚫 Access Denied: Admins only</p>;
    }
    if (route === '/officer/reports' && !['admin', 'officer'].includes(role)) {
      return <p style={{ color: 'red' }}>🚫 Access Denied: Officers only</p>;
    }
    return <p style={{ color: 'green' }}>✅ Access Granted to {route}</p>;
  };

  return (
    <div style={{ fontFamily: 'Arial', padding: '2rem' }}>
      <h2>Current Role: <span style={{ color: '#007acc' }}>{role}</span></h2>

      <div style={{ marginTop: '1rem', padding: '1rem', border: '1px solid #ccc', borderRadius: '8px' }}>
        <h3>🔒 Role-Based Menu</h3>
        {renderMenu()}
      </div>

      <div style={{ marginTop: '2rem' }}>
        <button onClick={() => setRole('citizen')} style={btnStyle}>Citizen</button>
        <button onClick={() => setRole('officer')} style={btnStyle}>Officer</button>
        <button onClick={() => setRole('admin')} style={btnStyle}>Admin</button>
      </div>

      <div style={{ marginTop: '2rem' }}>
        <h3>🔍 Simulate Route Access</h3>
        <select onChange={(e) => setRoute(e.target.value)} style={selectStyle}>
          <option value="">-- Select Route --</option>
          <option value="/citizen/profile">/citizen/profile</option>
          <option value="/officer/reports">/officer/reports</option>
          <option value="/admin/users">/admin/users</option>
        </select>
        <div style={{ marginTop: '1rem' }}>{route && simulateRouteAccess()}</div>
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

const selectStyle = {
  padding: '0.5rem',
  borderRadius: '4px',
  border: '1px solid #ccc',
  marginTop: '0.5rem'
};
