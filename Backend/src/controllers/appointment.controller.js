const Appointment = require('../models/Appointment');

const createAppointment = async (req, res) => {
  try {
    const appointment = new Appointment({ ...req.body, patientId: req.user._id });
    await appointment.save();
    res.status(201).send(appointment);
  } catch (e) {
    res.status(400).send(e);
  }
};

const getAppointments = async (req, res) => {
  try {
    let query = {};
    if (req.user.role === 'patient') query.patientId = req.user._id;
    if (req.user.role === 'doctor') query.doctorId = req.user._id;
    const appointments = await Appointment.find(query).populate('patientId', 'name').populate('doctorId', 'name');
    res.send(appointments);
  } catch (e) {
    res.status(500).send(e);
  }
};

const updateAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!appointment) return res.status(404).send();
    res.send(appointment);
  } catch (e) {
    res.status(400).send(e);
  }
};

const getCalendar = async (req, res) => {
  try {
    const { date } = req.query;
    const start = new Date(date);
    const end = new Date(date);
    end.setDate(end.getDate() + 1);
    const appointments = await Appointment.find({
      doctorId: req.user._id,
      startTime: { $gte: start, $lt: end }
    }).populate('patientId', 'name');
    res.send(appointments);
  } catch (e) {
    res.status(500).send(e);
  }
};

module.exports = { createAppointment, getAppointments, updateAppointment, getCalendar };
