import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const AdminPanel = () => {
  const [doctors, setDoctors] = useState([]);
  const [patients, setPatients] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [showAddDoctor, setShowAddDoctor] = useState(false);
  const [showAddPatient, setShowAddPatient] = useState(false);
  const [newDoctor, setNewDoctor] = useState({ name: '', specialty: '' });
  const [newPatient, setNewPatient] = useState({ name: '', email: '' });
  const navigate = useNavigate();

  useEffect(() => {
    // Load appointments from localStorage, fallback to mock data
    const storedAppointments = JSON.parse(localStorage.getItem('appointments') || '[]');
    if (storedAppointments.length > 0) {
      setAppointments(storedAppointments);
    } else {
      // Mock data with time
      setAppointments([
        { id: 1, patient: 'John Doe', doctor: 'Dr. Smith', date: '2025-10-01', time: '10:00 AM', status: 'Confirmed' },
        { id: 2, patient: 'Jane Smith', doctor: 'Dr. Johnson', date: '2025-10-05', time: '2:00 PM', status: 'Pending' },
        { id: 3, patient: 'Rudra', doctor: 'Dr. Sahil', date: '2025-12-04', time: '11:00 AM', status: 'Pending' }
      ]);
    }

    // Mock data for doctors and patients
    setDoctors([
      { id: 1, name: 'Dr. Smith', specialty: 'Cardiology' },
      { id: 2, name: 'Dr. Johnson', specialty: 'Dermatology' },
      { id: 3, name: 'Dr. Sahil', specialty: 'Sergen' }
    ]);
    setPatients([
      { id: 1, name: 'John Doe', email: 'john@example.com' },
      { id: 2, name: 'Jane Smith', email: 'jane@example.com' }
    ]);
  }, []);

  const handleLogout = () => {
    navigate('/login');
  };

  const addDoctor = () => {
    if (newDoctor.name && newDoctor.specialty) {
      setDoctors([...doctors, { id: doctors.length + 1, ...newDoctor }]);
      setNewDoctor({ name: '', specialty: '' });
      setShowAddDoctor(false);
      alert('Doctor added successfully!');
    } else {
      alert('Please fill all fields');
    }
  };

  const addPatient = () => {
    if (newPatient.name && newPatient.email) {
      setPatients([...patients, { id: patients.length + 1, ...newPatient }]);
      setNewPatient({ name: '', email: '' });
      setShowAddPatient(false);
      alert('Patient added successfully!');
    } else {
      alert('Please fill all fields');
    }
  };

  const updateAppointmentStatus = (id, status) => {
    const updatedAppointments = appointments.map(apt =>
      apt.id === id ? { ...apt, status } : apt
    );
    setAppointments(updatedAppointments);
    // Save to localStorage
    localStorage.setItem('appointments', JSON.stringify(updatedAppointments));
  };

  const totalAppointments = appointments.length;
  const confirmedAppointments = appointments.filter(apt => apt.status === 'Confirmed').length;
  const pendingAppointments = appointments.filter(apt => apt.status === 'Pending').length;

  return (
    <div style={{
      fontFamily: 'Arial, sans-serif',
      backgroundColor: '#f8f9fa',
      minHeight: '100vh',
      padding: '20px'
    }}>
      <header style={{
        backgroundColor: '#6f42c1',
        color: 'white',
        padding: '15px',
        borderRadius: '8px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '20px'
      }}>
        <h2 style={{ margin: 0 }}>🏥 Admin Panel</h2>
        <button onClick={handleLogout} style={{
          padding: '10px 15px',
          background: '#dc3545',
          color: 'white',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer'
        }}>Logout</button>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '20px' }}>
        <div style={{
          backgroundColor: 'white',
          padding: '20px',
          borderRadius: '8px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          textAlign: 'center'
        }}>
          <h3 style={{ color: '#6f42c1', margin: '0 0 10px 0' }}>📊 Total Appointments</h3>
          <p style={{ fontSize: '2em', fontWeight: 'bold', color: '#333' }}>{totalAppointments}</p>
        </div>
        <div style={{
          backgroundColor: 'white',
          padding: '20px',
          borderRadius: '8px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          textAlign: 'center'
        }}>
          <h3 style={{ color: '#28a745', margin: '0 0 10px 0' }}>✅ Confirmed</h3>
          <p style={{ fontSize: '2em', fontWeight: 'bold', color: '#333' }}>{confirmedAppointments}</p>
        </div>
        <div style={{
          backgroundColor: 'white',
          padding: '20px',
          borderRadius: '8px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          textAlign: 'center'
        }}>
          <h3 style={{ color: '#ffc107', margin: '0 0 10px 0' }}>⏳ Pending</h3>
          <p style={{ fontSize: '2em', fontWeight: 'bold', color: '#333' }}>{pendingAppointments}</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        <section style={{
          backgroundColor: 'white',
          padding: '20px',
          borderRadius: '8px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }}>
          <h3 style={{ color: '#333', borderBottom: '2px solid #6f42c1', paddingBottom: '10px' }}>👨‍⚕️ Manage Doctors</h3>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {doctors.map(doctor => (
              <li key={doctor.id} style={{
                backgroundColor: '#f8f9fa',
                padding: '10px',
                margin: '10px 0',
                borderRadius: '5px'
              }}>
                <strong>{doctor.name}</strong> - {doctor.specialty}
              </li>
            ))}
          </ul>
          <button
            onClick={() => setShowAddDoctor(!showAddDoctor)}
            style={{
              padding: '10px 15px',
              background: '#28a745',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer',
              marginTop: '10px'
            }}
          >
            {showAddDoctor ? 'Cancel' : 'Add Doctor'}
          </button>
          {showAddDoctor && (
            <div style={{ marginTop: '15px', padding: '15px', backgroundColor: '#f8f9fa', borderRadius: '5px' }}>
              <input
                type="text"
                placeholder="Doctor Name"
                value={newDoctor.name}
                onChange={(e) => setNewDoctor({ ...newDoctor, name: e.target.value })}
                style={{ width: '100%', padding: '8px', margin: '5px 0', border: '1px solid #ccc', borderRadius: '3px' }}
              />
              <input
                type="text"
                placeholder="Specialty"
                value={newDoctor.specialty}
                onChange={(e) => setNewDoctor({ ...newDoctor, specialty: e.target.value })}
                style={{ width: '100%', padding: '8px', margin: '5px 0', border: '1px solid #ccc', borderRadius: '3px' }}
              />
              <button onClick={addDoctor} style={{
                padding: '8px 15px',
                background: '#007bff',
                color: 'white',
                border: 'none',
                borderRadius: '3px',
                cursor: 'pointer',
                marginTop: '10px'
              }}>
                Add
              </button>
            </div>
          )}
        </section>

        <section style={{
          backgroundColor: 'white',
          padding: '20px',
          borderRadius: '8px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }}>
          <h3 style={{ color: '#333', borderBottom: '2px solid #6f42c1', paddingBottom: '10px' }}>👥 Manage Patients</h3>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {patients.map(patient => (
              <li key={patient.id} style={{
                backgroundColor: '#f8f9fa',
                padding: '10px',
                margin: '10px 0',
                borderRadius: '5px'
              }}>
                <strong>{patient.name}</strong> - {patient.email}
              </li>
            ))}
          </ul>
          <button
            onClick={() => setShowAddPatient(!showAddPatient)}
            style={{
              padding: '10px 15px',
              background: '#28a745',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer',
              marginTop: '10px'
            }}
          >
            {showAddPatient ? 'Cancel' : 'Add Patient'}
          </button>
          {showAddPatient && (
            <div style={{ marginTop: '15px', padding: '15px', backgroundColor: '#f8f9fa', borderRadius: '5px' }}>
              <input
                type="text"
                placeholder="Patient Name"
                value={newPatient.name}
                onChange={(e) => setNewPatient({ ...newPatient, name: e.target.value })}
                style={{ width: '100%', padding: '8px', margin: '5px 0', border: '1px solid #ccc', borderRadius: '3px' }}
              />
              <input
                type="email"
                placeholder="Email"
                value={newPatient.email}
                onChange={(e) => setNewPatient({ ...newPatient, email: e.target.value })}
                style={{ width: '100%', padding: '8px', margin: '5px 0', border: '1px solid #ccc', borderRadius: '3px' }}
              />
              <button onClick={addPatient} style={{
                padding: '8px 15px',
                background: '#007bff',
                color: 'white',
                border: 'none',
                borderRadius: '3px',
                cursor: 'pointer',
                marginTop: '10px'
              }}>
                Add
              </button>
            </div>
          )}
        </section>

        <section style={{
          backgroundColor: 'white',
          padding: '20px',
          borderRadius: '8px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          gridColumn: 'span 2'
        }}>
          <h3 style={{ color: '#333', borderBottom: '2px solid #6f42c1', paddingBottom: '10px' }}>📅 Appointments Overview</h3>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {appointments.map(apt => (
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
                  <strong>{apt.patient}</strong> with {apt.doctor} on {apt.date} at {apt.time} ({apt.status})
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
                        Approve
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
        </section>
      </div>
    </div>
  );
};

export default AdminPanel;
