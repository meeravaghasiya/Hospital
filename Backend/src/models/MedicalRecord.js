const mongoose = require('mongoose');
const MedicalRecordSchema = new mongoose.Schema({
  appointmentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Appointment' },
  patientId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  doctorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  notes: String,
  prescriptionFile: String // filepath/URL
});
module.exports = mongoose.model('MedicalRecord', MedicalRecordSchema);
