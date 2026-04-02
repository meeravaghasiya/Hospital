import React from 'react';
import { Routes, Route, Navigate, Link, useLocation } from 'react-router-dom';
import './App.css';
import Login from './pages/Login';
import Register from './pages/Register';
import PatientDashboard from './pages/PatientDashboard';
import DoctorDashboard from './pages/DoctorDashboard';
import AdminPanel from './pages/AdminPanel';

function App() {
  const location = useLocation();
 const hideHeader = location.pathname === '/login' || location.pathname === '/register';

   return (
     <div className="App">
     {!hideHeader && (
      <header className="App-header">
          <h1>Hospital Management System</h1> 
           <nav>
             <Link to="/login" className="nav-link">Login</Link> | <Link to="/register" className="nav-link">Register</Link>
        </nav>
          </header>
        )}
      <main className={hideHeader ? 'no-header' : ''}>
        <Routes>
          <Route path="/" element={<Navigate to="/login" />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/patient-dashboard" element={<PatientDashboard />} />
          <Route path="/doctor-dashboard" element={<DoctorDashboard />} />
          <Route path="/admin" element={<AdminPanel />} />
        </Routes>
      </main>
//     </div>
  );
 }

export default App;
