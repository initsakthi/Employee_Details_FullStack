const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect('mongodb://127.0.0.1:27017/employeeDB', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const db = mongoose.connection;
db.once('open', () => {
  console.log('MongoDB connected');
});

// Define Employee Schema
const employeeSchema = new mongoose.Schema({
  id: Number,
  name: String,
  baseSalary: Number,
  hra: Number,
  da: Number,
  incomeTax: Number,
  lic: Number,
  pf: Number,
  grossPay: Number,
  deductions: Number,
  netPay: Number,
});

const Employee = mongoose.model('Employee', employeeSchema);

// API route to fetch employee by ID
app.get('/employees/:id', async (req, res) => {
  const id = parseInt(req.params.id);
  try {
    const employee = await Employee.findOne({ id });
    if (!employee) return res.status(404).json({ message: 'Employee not found' });
    res.json(employee);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
