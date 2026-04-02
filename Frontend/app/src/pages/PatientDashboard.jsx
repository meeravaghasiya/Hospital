import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const PatientDashboard = () => {
  const [appointments, setAppointments] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [searchSpecialty, setSearchSpecialty] = useState('');
  const [medicalHistory, setMedicalHistory] = useState([]);
  const [prescriptionFile, setPrescriptionFile] = useState(null);
  const [selectedDoctor, setSelectedDoctor] = useState('');
  const [appointmentDate, setAppointmentDate] = useState('');
  const [appointmentTime, setAppointmentTime] = useState('');
  const navigate = useNavigate();
  const currentPatient = 'John Doe'; // Mock logged in patient

  useEffect(() => {
    // Mock data
    setDoctors([
      { id: 1, name: 'Dr. Smith', specialty: 'Cardiology' },
      { id: 2, name: 'Dr. Johnson', specialty: 'Dermatology' },
      { id: 3, name: 'Dr. Lee', specialty: 'Neurology' },
      { id: 4, name: 'Dr. Sahil', specialty: 'Sergen' }
    ]);
    setMedicalHistory([
      { id: 1, date: '2023-09-15', diagnosis: 'Hypertension', treatment: 'Medication prescribed' },
      { id: 2, date: '2023-08-20', diagnosis: 'Common Cold', treatment: 'Rest and fluids' }
    ]);

    // Load appointments from localStorage
    const allAppointments = JSON.parse(localStorage.getItem('appointments') || '[]');
    setAppointments(allAppointments.filter(apt => apt.patient === currentPatient));
  }, []);

  const filteredDoctors = doctors.filter(doctor =>
    doctor.specialty.toLowerCase().includes(searchSpecialty.toLowerCase())
  );

  const handleLogout = () => {
    navigate('/login');
  };

  const handleBookAppointment = () => {
    if (selectedDoctor && appointmentDate && appointmentTime) {
      const newAppointment = {
        id: Date.now(), // Use timestamp for unique ID
        patient: currentPatient,
        doctor: selectedDoctor,
        date: appointmentDate,
        time: appointmentTime,
        status: 'Pending'
      };

      // Save to localStorage
      const allAppointments = JSON.parse(localStorage.getItem('appointments') || '[]');
      allAppointments.push(newAppointment);
      localStorage.setItem('appointments', JSON.stringify(allAppointments));

      // Update local state
      setAppointments([...appointments, newAppointment]);
      setSelectedDoctor('');
      setAppointmentDate('');
      setAppointmentTime('');
      alert('Appointment booked successfully!');
    } else {
      alert('Please fill all fields');
    }
  };

  const handlePrescriptionUpload = (e) => {
    setPrescriptionFile(e.target.files[0]);
  };

  const submitPrescription = () => {
    if (prescriptionFile) {
      alert(`Prescription "${prescriptionFile.name}" uploaded successfully!`);
      setPrescriptionFile(null);
    } else {
      alert('Please select a file to upload');
    }
  };

  return (
    <div style={{
      fontFamily: 'Arial, sans-serif',
      backgroundColor: '#f8f9fa',
      minHeight: '100vh',
      padding: '20px'
    }}>
      <header style={{
        backgroundColor: '#007bff',
        color: 'white',
        padding: '15px',
        borderRadius: '8px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '20px'
      }}>
        <h2 style={{ margin: 0 }}>🏥 Patient Dashboard</h2>
        <button onClick={handleLogout} style={{
          padding: '10px 15px',
          background: '#dc3545',
          color: 'white',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer'
        }}>Logout</button>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        <section style={{
          backgroundColor: 'white',
          padding: '20px',
          borderRadius: '8px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }}>
          <h3 style={{ color: '#333', borderBottom: '2px solid #007bff', paddingBottom: '10px' }}>📅 My Appointments</h3>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {appointments.map(apt => (
              <li key={apt.id} style={{
                backgroundColor: apt.status === 'Confirmed' ? '#d4edda' : '#fff3cd',
                padding: '10px',
                margin: '10px 0',
                borderRadius: '5px',
                borderLeft: `5px solid ${apt.status === 'Confirmed' ? '#28a745' : '#ffc107'}`
              }}>
                <strong>{apt.doctor}</strong> - {apt.date} at {apt.time} ({apt.status})
              </li>
            ))}
          </ul>
        </section>

        <section style={{
          backgroundColor: 'white',
          padding: '20px',
          borderRadius: '8px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }}>
          <h3 style={{ color: '#333', borderBottom: '2px solid #007bff', paddingBottom: '10px' }}>📋 Medical History</h3>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {medicalHistory.map(record => (
              <li key={record.id} style={{
                backgroundColor: '#f8f9fa',
                padding: '10px',
                margin: '10px 0',
                borderRadius: '5px'
              }}>
                <strong>{record.date}:</strong> {record.diagnosis} - {record.treatment}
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
          <h3 style={{ color: '#333', borderBottom: '2px solid #007bff', paddingBottom: '10px' }}>🔍 Book Appointment</h3>
          <div style={{ marginBottom: '15px' }}>
            <input
              type="text"
              placeholder="Search by specialty"
              value={searchSpecialty}
              onChange={(e) => setSearchSpecialty(e.target.value)}
              style={{
                width: '100%',
                padding: '10px',
                border: '1px solid #ccc',
                borderRadius: '5px',
                fontSize: '16px',
                marginBottom: '10px'
              }}
            />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '10px', marginBottom: '20px' }}>
            {filteredDoctors.map(doctor => (
              <div key={doctor.id} style={{
                backgroundColor: '#e9ecef',
                padding: '10px',
                borderRadius: '5px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <span><strong>{doctor.name}</strong> - {doctor.specialty}</span>
                <button
                  onClick={() => setSelectedDoctor(doctor.name)}
                  style={{
                    padding: '5px 10px',
                    background: selectedDoctor === doctor.name ? '#28a745' : '#007bff',
                    color: 'white',
                    border: 'none',
                    borderRadius: '3px',
                    cursor: 'pointer'
                  }}
                >
                  Select
                </button>
              </div>
            ))}
          </div>
          {selectedDoctor && (
            <div style={{ marginTop: '20px', padding: '15px', backgroundColor: '#f8f9fa', borderRadius: '5px' }}>
              <h4>Book with {selectedDoctor}</h4>
              <div style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
                <input
                  type="date"
                  value={appointmentDate}
                  onChange={(e) => setAppointmentDate(e.target.value)}
                  style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '3px' }}
                />
                <input
                  type="time"
                  value={appointmentTime}
                  onChange={(e) => setAppointmentTime(e.target.value)}
                  style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '3px' }}
                />
              </div>
              <button onClick={handleBookAppointment} style={{
                padding: '10px 15px',
                background: '#28a745',
                color: 'white',
                border: 'none',
                borderRadius: '5px',
                cursor: 'pointer'
              }}>
                Book Appointment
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
          <h3 style={{ color: '#333', borderBottom: '2px solid #007bff', paddingBottom: '10px' }}>💊 Upload Prescription</h3>
          <div style={{ marginBottom: '15px' }}>
            <input
              type="file"
              accept=".pdf,.jpg,.png"
              onChange={handlePrescriptionUpload}
              style={{ marginBottom: '10px' }}
            />
            <button onClick={submitPrescription} style={{
              padding: '10px 15px',
              background: '#17a2b8',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer',
              marginLeft: '10px'
            }}>
              Upload
            </button>
          </div>
          {prescriptionFile && <p>Selected file: {prescriptionFile.name}</p>}
        </section>
      </div>
    </div>
  );
};

export default PatientDashboard;
