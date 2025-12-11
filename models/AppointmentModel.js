const mongoose = require('mongoose');

const AppointmentSchema = new mongoose.Schema({
  // Schedule Info
  date: { type: String, required: true },
  time: { type: String, required: true },
  
  // Patient Info
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  sex: { type: String, required: true },
  birthday: { type: String, required: true },
  maritalStatus: { type: String, required: true },
  
  // Contact Info
  email: { type: String, required: true },
  phone: { type: String, required: true },
  address: { type: String, required: true },
  
  // Emergency Contact
  emergencyName: { type: String, required: true },
  emergencyPhone: { type: String, required: true },
  
  // Extra
  reason: { type: String },
  status: { type: String, default: 'Pending' }, // Defaults to Pending
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Appointment', AppointmentSchema);