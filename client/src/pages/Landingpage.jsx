import React from 'react';
import { Link } from 'react-router-dom';
import './LandingPage.css';

const roles = [
  { name: 'Admin', desc: 'Manage users, roles, and audit logs.' },
  { name: 'Officer', desc: 'Handle citizen requests and approvals.' },
  { name: 'Citizen', desc: 'Submit service requests and track status.' },
];

export default function LandingPage() {
  return (
    <div className="landing-container">
      <header>
        <h1>GovTech Simulation Portal</h1>
        <p>A secure platform for citizen services and role-based access.</p>
      </header>

      <section className="role-grid">
        {roles.map(role => (
          <div key={role.name} className="role-card">
            <h2>{role.name}</h2>
            <p>{role.desc}</p>
          </div>
        ))}
      </section>

      <div className="nav-buttons">
        <Link to="/" className="btn">Back to Login</Link>
        <Link to="/signup" className="btn secondary">Signup</Link>
      </div>

      <footer>
        &copy; 2025 GovTech Simulation. All rights reserved.
      </footer>
    </div>
  );
}
