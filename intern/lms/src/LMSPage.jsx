import React, { useState } from 'react';
import './index.css';
import AdminLogin from './AdminLogin';
import TrainerLogin from './TrainerLogin';
import StudentLogin from './StudentLogin';
import StudentRegister from './StudentRegister';
import AdminDashboard from './AdminDashboard';
import TrainerDashboard from './TrainerDashboard';
import StudentDashboard from './StudentDashboard';
import bgImage from './assets/pics/image.jpg';
import logo from './assets/pics/kapil.png';

const LMSPage = () => {
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [showTrainerLogin, setShowTrainerLogin] = useState(false);
  const [showStudentLogin, setShowStudentLogin] = useState(false);
  const [showStudentRegister, setShowStudentRegister] = useState(false);

  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [isTrainerLoggedIn, setIsTrainerLoggedIn] = useState(false);
  const [isStudentLoggedIn, setIsStudentLoggedIn] = useState(false);

  // Login success handlers
  const handleAdminLoginSuccess = () => setIsAdminLoggedIn(true);
  const handleTrainerLoginSuccess = () => setIsTrainerLoggedIn(true);
  const handleStudentLoginSuccess = () => setIsStudentLoggedIn(true);

  // Dashboards with proper logout reset
  if (isAdminLoggedIn) {
    return (
      <AdminDashboard
        onLogout={() => {
          setIsAdminLoggedIn(false);
          setShowAdminLogin(false); // reset modal
        }}
      />
    );
  }

  if (isTrainerLoggedIn) {
    return (
      <TrainerDashboard
        onLogout={() => {
          setIsTrainerLoggedIn(false);
          setShowTrainerLogin(false); // reset modal
        }}
      />
    );
  }

  if (isStudentLoggedIn) {
    return (
      <StudentDashboard
        onLogout={() => {
          setIsStudentLoggedIn(false);
          setShowStudentLogin(false); // reset modal
        }}
      />
    );
  }

  return (
    <div className="lms-page">
      {/* Navbar */}
      <div className="navbar">
        <div className="logo">
          <img src={logo} alt="Kapil Logo" className="logo" />
          <span className="logo-text">
            <span className="kapil">Kapil</span> IT Skill Hub
          </span>
        </div>
        <div className="buttons">
          <button className="admin" onClick={() => setShowAdminLogin(true)}>Admin Login</button>
          <button className="trainer" onClick={() => setShowTrainerLogin(true)}>Trainer Login</button>
          <button className="student" onClick={() => setShowStudentLogin(true)}>Student Login</button>
        </div>
      </div>

      {/* Hero Section */}
      <section
        className="hero"
        style={{
          backgroundImage: `url(${bgImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          height: '90vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
        }}
      >
        <div className="center-box">
          <h1 style={{ color: 'black', textAlign: 'center' }}>Learning Management System</h1>
          <p style={{ color: 'black', textAlign: 'center', maxWidth: '600px' }}>
            One View Academy is a massive open online course provider, and its learning experience arranges coursework into a series of modules and lessons that can include videos, text notes, and assessments.
          </p>
        </div>

        {/* Admin Login */}
        {showAdminLogin && (
          <div className="modal-overlay">
            <AdminLogin
              onClose={() => setShowAdminLogin(false)}
              onLoginSuccess={handleAdminLoginSuccess}
            />
          </div>
        )}

        {/* Trainer Login */}
        {showTrainerLogin && (
          <div className="modal-overlay">
            <TrainerLogin
              onClose={() => setShowTrainerLogin(false)}
              onLoginSuccess={handleTrainerLoginSuccess}
            />
          </div>
        )}

        {/* Student Login */}
        {showStudentLogin && (
          <div className="modal-overlay">
            <StudentLogin
              onClose={() => setShowStudentLogin(false)}
              onLoginSuccess={handleStudentLoginSuccess}
              onRegisterClick={() => {
                setShowStudentLogin(false);
                setShowStudentRegister(true);
              }}
            />
          </div>
        )}

        {/* Student Register */}
        {showStudentRegister && (
          <div className="modal-overlay">
            <StudentRegister
              onClose={() => {
                setShowStudentRegister(false);
                setShowStudentLogin(true); // Back to login
              }}
            />
          </div>
        )}
      </section>
    </div>
  );
};

export default LMSPage;
