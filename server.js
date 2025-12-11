const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

// Import the Model we just created
const Appointment = require('./models/AppointmentModel');

const app = express();

// Middleware
app.use(cors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
    allowedHeaders: ['Content-Type']
}));

app.use(express.json());

// Database Connection
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/clinic_db')
  .then(() => console.log('MongoDB Connected Successfully'))
  .catch(err => console.log(err));

// --- ROUTES ---

// 1. Test Route
app.get('/', (req, res) => {
  res.send('Clinic API is running...');
});

// 2. CREATE Appointment Route (Receives data from Frontend)
app.post('/api/book', async (req, res) => {
  try {
    // Create new appointment using the data sent from React
    const newAppointment = new Appointment(req.body);
    
    // Save to Database
    const savedAppointment = await newAppointment.save();
    
    // Send success response back to React
    res.status(201).json({ message: "Booking Successful!", data: savedAppointment });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ... existing POST route above ...

// 3. READ Route (GET all appointments) - REQUIRED FOR LAB 7
app.get('/api/appointments', async (req, res) => {
  try {
    // .find() fetches all documents from the collection
    const appointments = await Appointment.find();
    
    // Return them as JSON with status 200
    res.status(200).json(appointments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 4. UPDATE APPOINTMENT Route (Changed to PATCH for Lab 8)
app.patch('/api/appointment/:id', async (req, res) => {
  try {
    const { status, date, time } = req.body;
    
    const updateData = {};
    if (status) updateData.status = status;
    if (date) updateData.date = date;
    if (time) updateData.time = time;

    const updatedAppt = await Appointment.findByIdAndUpdate(
      req.params.id, 
      updateData, 
      { new: true }
    );
    res.json(updatedAppt);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 5. DELETE Route (Changed to status 204 for Lab 8)
app.delete('/api/appointment/:id', async (req, res) => {
  try {
    await Appointment.findByIdAndDelete(req.params.id);
    // Lab Requirement: Return 204 (No Content) on success
    res.status(204).send(); 
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));