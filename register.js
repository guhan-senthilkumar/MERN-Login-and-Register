import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './register.css';

function Register() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const registerUser = async (e) => {
    e.preventDefault();
    console.log('Attempting to register with:', { email, password });

    try {
      const res = await axios.post('http://localhost:5000/register', { email, password });
      console.log('Response from backend:', res);

      if (res.data.status === 'ok') {
        alert('Registration successful!');
        navigate('/');
      } else {
        alert('Registration failed: ' + (res.data.error || 'Unknown error'));
      }
    } catch (error) {
      console.error('Axios error:', error);
      if (error.response) {
        alert(`Server error (${error.response.status}): ${error.response.data.error}`);
      } else if (error.request) {
        alert('No response from server. Please check backend.');
      } else {
        alert('Error: ' + error.message);
      }
    }
  };

  return (
    <div className="formcontainer">
      <div id="box">
        <form onSubmit={registerUser}>
          <h1>REGISTER</h1>
          <input
            type="email"
            className="custom-input"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            className="custom-input"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit">Register</button>
        </form>
      </div>
    </div>
  );
}

export default Register;
