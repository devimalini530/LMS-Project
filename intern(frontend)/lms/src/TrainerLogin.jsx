import React, { useState } from 'react';
import axios from 'axios';
import './TrainerLogin.css';

const TrainerLogin = ({ onClose, onLoginSuccess }) => {
  const [email, setEmail] = useState('');
  const [trainerId, setTrainerId] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!email || !trainerId) {
      setError("All fields are required");
      return;
    }

    try {
      const response = await axios.post("http://localhost:9700/api/trainers/login", {
        email: email,
        trId: trainerId
      });

      // Save trainer email and ID separately
      localStorage.setItem("trainerEmail", email); // ✅ Trainer email for dashboard
      localStorage.setItem("trainerId", response.data.trId);

      setSuccess('Login Successful!');
      setTimeout(() => {
        onLoginSuccess(email); // Pass email to TrainerDashboard
      }, 1000);

    } catch (err) {
      if(err.response) {
        setError(err.response.data.message || "Login Failed");
      } else {
        setError("Server not reachable");
      }
    }
  };

  return (
    <div className="popup-overlay" onClick={onClose}>
      <div className="popup" onClick={(e) => e.stopPropagation()}>
        <h2>Trainer Login</h2>
        {success && <div className="success">{success}</div>}
        {error && <div className="error">{error}</div>}
        <form onSubmit={handleLogin}>
          <div className="form-row">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter Email ID"
              required
            />
          </div>
          <div className="form-row">
            <input
              type="text"
              value={trainerId}
              onChange={(e) => setTrainerId(e.target.value)}
              placeholder="Enter Trainer ID"
              required
            />
          </div>
          <div className="popup-buttons">
            <button type="submit" className="login-btn">Login</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TrainerLogin;
