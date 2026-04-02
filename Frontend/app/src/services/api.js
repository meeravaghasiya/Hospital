// Mock API functions for Hospital Management System

// Authentication
export const login = async (email, password, role) => {
  // Mock login logic
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (email && password) {
        resolve({ success: true, user: { email, role } });
      } else {
        reject({ success: false, message: 'Invalid credentials' });
      }
    }, 1000);
  });
};

export const register = async (name, email, password, role) => {
  // Mock register logic
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (name && email && password) {
        resolve({ success: true, message: 'Registration successful' });
      } else {
        reject({ success: false, message: 'All fields are required' });
      }
    }, 1000);
  });
};

// Doctors
export const getDoctors = async () => {
  // Mock doctors data
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: 1, name: 'Dr. Smith', specialty: 'Cardiology' },
        { id: 2, name: 'Dr. Johnson', specialty: 'Dermatology' },
        { id: 3, name: 'Dr. Lee', specialty: 'Neurology' }
      ]);
    }, 500);
  });
};

export const addDoctor = async (doctor) => {
  // Mock add doctor
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true, doctor: { id: Date.now(), ...doctor } });
    }, 500);
  });
};

// Patients
export const getPatients = async () => {
  // Mock patients data
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: 1, name: 'John Doe', email: 'john@example.com' },
        { id: 2, name: 'Jane Smith', email: 'jane@example.com' }
      ]);
    }, 500);
  });
};

export const addPatient = async (patient) => {
  // Mock add patient
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true, patient: { id: Date.now(), ...patient } });
    }, 500);
  });
};

// Appointments
export const getAppointments = async (role, userId) => {
  // Mock appointments data
  return new Promise((resolve) => {
    setTimeout(() => {
      const appointments = [
        { id: 1, patient: 'John Doe', doctor: 'Dr. Smith', date: '2023-10-01', time: '10:00 AM', status: 'Confirmed' },
        { id: 2, patient: 'Jane Smith', doctor: 'Dr. Johnson', date: '2023-10-05', time: '2:00 PM', status: 'Pending' }
      ];
      resolve(appointments);
    }, 500);
  });
};

export const bookAppointment = async (appointment) => {
  // Mock book appointment
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true, appointment: { id: Date.now(), ...appointment } });
    }, 500);
  });
};

export const updateAppointmentStatus = async (id, status) => {
  // Mock update appointment status
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true, message: 'Appointment status updated' });
    }, 500);
  });
};

// Medical History
export const getMedicalHistory = async (patientId) => {
  // Mock medical history
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: 1, date: '2023-09-15', diagnosis: 'Hypertension', treatment: 'Medication prescribed' },
        { id: 2, date: '2023-08-20', diagnosis: 'Common Cold', treatment: 'Rest and fluids' }
      ]);
    }, 500);
  });
};

// Prescription Upload
export const uploadPrescription = async (file, patientId) => {
  // Mock upload prescription
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true, message: 'Prescription uploaded successfully' });
    }, 1000);
  });
};
