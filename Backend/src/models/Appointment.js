const mongoose = require('mongoose');
const AppointmentSchema = new mongoose.Schema({
  patientId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  doctorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  startTime: Date,
  endTime: Date,
  status: { type: String, default: 'confirmed' }
});
module.exports = mongoose.model('Appointment', AppointmentSchema);
