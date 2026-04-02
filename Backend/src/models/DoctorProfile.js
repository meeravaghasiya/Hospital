const mongoose = require('mongoose');
const DoctorProfileSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  speciality: String,
  bio: String
});
module.exports = mongoose.model('DoctorProfile', DoctorProfileSchema);
