import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LoginPage from './pages/Loginpage';
import LandingPage from './pages/Landingpage';
import Signup from './pages/Signup';
import RoleMenu from './pages/Task';
import Dashboard from './pages/Dashboard';


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/landing" element={<LandingPage />} />
         <Route path="/signup" element={<Signup />} /> 
          <Route path="/task" element={<RoleMenu />} /> 
           <Route path="/dashboard" element={<Dashboard />} /> 
      </Routes>

    </Router>
  );
}

export default App;
