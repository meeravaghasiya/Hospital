import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const DoctorDashboard = () => {
  const [appointments, setAppointments] = useState([]);
  const [patients, setPatients] = useState([]);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [prescriptionFile, setPrescriptionFile] = useState(null);
  const [selectedPatient, setSelectedPatient] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    // Mock data
    setAppointments([
      { id: 1, patient: 'John Doe', date: '2023-10-01', time: '10:00 AM', status: 'Confirmed' },
      { id: 2, patient: 'Jane Smith', date: '2023-10-01', time: '2:00 PM', status: 'Confirmed' },
      { id: 3, patient: 'Bob Johnson', date: '2023-10-05', time: '11:00 AM', status: 'Pending' }
    ]);
    setPatients([
      { id: 1, name: 'John Doe', email: 'john@example.com', lastVisit: '2023-09-15' },
      { id: 2, name: 'Jane Smith', email: 'jane@example.com', lastVisit: '2023-08-20' },
      { id: 3, name: 'Bob Johnson', email: 'bob@example.com', lastVisit: '2023-07-10' }
    ]);
  }, []);

  const filteredAppointments = appointments.filter(apt => apt.date === selectedDate);

  const handleLogout = () => {
    navigate('/login');
  };

  const handlePrescriptionUpload = (e) => {
    setPrescriptionFile(e.target.files[0]);
  };

  const submitPrescription = () => {
    if (prescriptionFile && selectedPatient) {
      alert(`Prescription "${prescriptionFile.name}" uploaded for ${selectedPatient}!`);
      setPrescriptionFile(null);
      setSelectedPatient('');
    } else {
      alert('Please select a patient and file to upload');
    }
  };

  const updateAppointmentStatus = (id, status) => {
    setAppointments(appointments.map(apt =>
      apt.id === id ? { ...apt, status } : apt
    ));
  };

  return (
    <div style={{
      fontFamily: 'Arial, sans-serif',
      backgroundColor: '#f8f9fa',
      minHeight: '100vh',
      padding: '20px'
    }}>
      <header style={{
        backgroundColor: '#28a745',
        color: 'white',
        padding: '15px',
        borderRadius: '8px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '20px'
      }}>
        <h2 style={{ margin: 0 }}>🏥 Doctor Dashboard</h2>
        <button onClick={handleLogout} style={{
          padding: '10px 15px',
          background: '#dc3545',
          color: 'white',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer'
        }}>Logout</button>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px' }}>
        <section style={{
          backgroundColor: 'white',
          padding: '20px',
          borderRadius: '8px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }}>
          <h3 style={{ color: '#333', borderBottom: '2px solid #28a745', paddingBottom: '10px' }}>📅 Calendar View</h3>
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Select Date:</label>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              style={{
                padding: '10px',
                border: '1px solid #ccc',
                borderRadius: '5px',
                fontSize: '16px'
              }}
            />
          </div>
          <h4>Appointments for {selectedDate}:</h4>
          {filteredAppointments.length > 0 ? (
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {filteredAppointments.map(apt => (
                <li key={apt.id} style={{
                  backgroundColor: apt.status === 'Confirmed' ? '#d4edda' : '#fff3cd',
                  padding: '15px',
                  margin: '10px 0',
                  borderRadius: '5px',
                  borderLeft: `5px solid ${apt.status === 'Confirmed' ? '#28a745' : '#ffc107'}`,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}>
                  <div>
                    <strong>{apt.patient}</strong> - {apt.time} ({apt.status})
                  </div>
                  <div>
                    {apt.status === 'Pending' && (
                      <>
                        <button
                          onClick={() => updateAppointmentStatus(apt.id, 'Confirmed')}
                          style={{
                            padding: '5px 10px',
                            background: '#28a745',
                            color: 'white',
                            border: 'none',
                            borderRadius: '3px',
                            cursor: 'pointer',
                            marginRight: '5px'
                          }}
                        >
                          Confirm
                        </button>
                        <button
                          onClick={() => updateAppointmentStatus(apt.id, 'Cancelled')}
                          style={{
                            padding: '5px 10px',
                            background: '#dc3545',
                            color: 'white',
                            border: 'none',
                            borderRadius: '3px',
                            cursor: 'pointer'
                          }}
                        >
                          Cancel
                        </button>
                      </>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p>No appointments for this date.</p>
          )}
        </section>

        <section style={{
          backgroundColor: 'white',
          padding: '20px',
          borderRadius: '8px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }}>
          <h3 style={{ color: '#333', borderBottom: '2px solid #28a745', paddingBottom: '10px' }}>👥 My Patients</h3>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {patients.map(patient => (
              <li key={patient.id} style={{
                backgroundColor: '#f8f9fa',
                padding: '10px',
                margin: '10px 0',
                borderRadius: '5px',
                cursor: 'pointer'
              }} onClick={() => setSelectedPatient(patient.name)}>
                <strong>{patient.name}</strong><br />
                <small>{patient.email}</small><br />
                <small>Last visit: {patient.lastVisit}</small>
              </li>
            ))}
          </ul>
        </section>

        <section style={{
          backgroundColor: 'white',
          padding: '20px',
          borderRadius: '8px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          gridColumn: 'span 2'
        }}>
          <h3 style={{ color: '#333', borderBottom: '2px solid #28a745', paddingBottom: '10px' }}>💊 Upload Prescription</h3>
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Select Patient:</label>
            <select
              value={selectedPatient}
              onChange={(e) => setSelectedPatient(e.target.value)}
              style={{
                width: '100%',
                padding: '10px',
                border: '1px solid #ccc',
                borderRadius: '5px',
                fontSize: '16px',
                marginBottom: '10px'
              }}
            >
              <option value="">Choose a patient</option>
              {patients.map(patient => (
                <option key={patient.id} value={patient.name}>{patient.name}</option>
              ))}
            </select>
          </div>
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Upload Prescription File:</label>
            <input
              type="file"
              accept=".pdf,.jpg,.png"
              onChange={handlePrescriptionUpload}
              style={{ marginBottom: '10px' }}
            />
          </div>
          <button onClick={submitPrescription} style={{
            padding: '10px 15px',
            background: '#17a2b8',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer'
          }}>
            Upload Prescription
          </button>
          {prescriptionFile && <p style={{ marginTop: '10px' }}>Selected file: {prescriptionFile.name}</p>}
        </section>
      </div>
    </div>
  );
};

export default DoctorDashboard;
