import React, { useState } from 'react';
import axios from 'axios';

function Register() {
  const [userData, setUserData] = useState({
    name: '',
    email: '',
    password: ''
  });

  // Use API base from .env (local or production)
  const API = process.env.REACT_APP_API_BASE_URL || '';

  // Update input fields
  const handleChange = (e) => {
    setUserData({ ...userData, [e.target.name]: e.target.value });
  };

  // Form submit handler
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic validation
    if (!userData.name || !userData.email || !userData.password) {
      alert("All fields are required!");
      return;
    }

    try {
      const response = await axios.post(
        `${API}/api/register`, // Fixed backend route
        userData,
        { headers: { 'Content-Type': 'application/json' } }
      );
      console.log('Backend response:', response.data);
      alert(response.data.message || "Registration successful!");
      setUserData({ name: '', email: '', password: '' }); // Clear form
    } catch (err) {
      console.error('API error:', err.response?.data || err);
      alert(err.response?.data?.message || "Registration failed!");
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: '400px', margin: 'auto' }}>
      <h2>Register</h2>
      <input
        type="text"
        name="name"
        placeholder="Name"
        value={userData.name}
        onChange={handleChange}
        required
        style={{ width: '100%', marginBottom: '10px', padding: '8px' }}
      />
      <input
        type="email"
        name="email"
        placeholder="Email"
        value={userData.email}
        onChange={handleChange}
        required
        style={{ width: '100%', marginBottom: '10px', padding: '8px' }}
      />
      <input
        type="password"
        name="password"
        placeholder="Password"
        value={userData.password}
        onChange={handleChange}
        required
        style={{ width: '100%', marginBottom: '10px', padding: '8px' }}
      />
      <button
        type="submit"
        style={{ width: '100%', padding: '10px', backgroundColor: '#4CAF50', color: 'white', border: 'none' }}
      >
        Register
      </button>
    </form>
  );
}

export default Register;
