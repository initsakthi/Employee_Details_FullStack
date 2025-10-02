import React, { useState } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [employeeId, setEmployeeId] = useState('');
  const [employee, setEmployee] = useState(null);

  const fetchEmployee = async () => {
    try {
      const response = await axios.get(`http://localhost:5000/employees/${employeeId}`);
      setEmployee(response.data);
    } catch (error) {
      setEmployee(null);
      alert('Employee not found');
    }
  };

  return (
    <div className="container">
      <h2 className="title">Employee Salary details</h2>
      <div className="form">
        <label>User ID</label>
        <input
          type="text"
          value={employeeId}
          placeholder='Enter user Id'
          onChange={(e) => setEmployeeId(e.target.value)}
        />
        <button onClick={fetchEmployee}>SUBMIT</button>
      </div>

    {employee && (
    <div class="card">
    <p>Employee name: {employee.name}</p>
    <p>Employee Id: {employee.id?.toFixed(2)}</p>

    <p>Base Salary: ₹{employee.baseSalary?.toFixed(2)}</p>
    <p>HRA: ₹{employee.hra?.toFixed(2)}</p>
    <p>DA: ₹{employee.da?.toFixed(2)}</p>
    <p>Gross Pay: ₹{employee.grossPay?.toFixed(2)}</p>
    <p>Deductions: ₹{employee.deductions?.toFixed(2)}</p>
    <p>Net Pay: ₹{employee.netPay?.toFixed(2)}</p>
  </div>
)}

    </div>
  );
}

export default App;
