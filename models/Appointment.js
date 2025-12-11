const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
    patientName: { type: String, required: true },
    doctor: { type: String, required: true }, // e.g., Dr. Smith
    type: { type: String, default: 'Consultation' }, // e.g., Checkup, Emergency
    date: { type: String, required: true },
    status: { type: String, default: 'Scheduled' } // Scheduled, Completed, Cancelled
}, { timestamps: true });

module.exports = mongoose.model('Appointment', appointmentSchema);