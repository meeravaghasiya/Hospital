import React from 'react';
import { Link } from 'react-router-dom';

const Sidebar = ({ role }) => {
  return (
    <aside style={{ width: '200px', background: '#f4f4f4', padding: '10px', height: '100vh', position: 'fixed', left: '0' }}>
      <h3>Navigation</h3>
      <ul style={{ listStyle: 'none', padding: '0' }}>
        {role === 'patient' && (
          <>
            <li><Link to="/patient-dashboard">Dashboard</Link></li>
            <li><Link to="/appointments">My Appointments</Link></li>
            <li><Link to="/history">Medical History</Link></li>
          </>
        )}
        {role === 'doctor' && (
          <>
            <li><Link to="/doctor-dashboard">Dashboard</Link></li>
            <li><Link to="/calendar">Calendar</Link></li>
            <li><Link to="/patients">Patients</Link></li>
          </>
        )}
        {role === 'admin' && (
          <>
            <li><Link to="/admin">Dashboard</Link></li>
            <li><Link to="/manage-doctors">Manage Doctors</Link></li>
            <li><Link to="/manage-patients">Manage Patients</Link></li>
          </>
        )}
      </ul>
    </aside>
  );
};

export default Sidebar;
