import React, { useState } from "react";
import "./StudentLogin.css";

function StudentLogin({ onClose, onLoginSuccess, onRegisterClick }) {
  const [email, setEmail] = useState("");
  const [studentId, setStudentId] = useState("");
  const [popupMessage, setPopupMessage] = useState("");

  const showPopup = (message) => {
    setPopupMessage(message);
    setTimeout(() => setPopupMessage(""), 3000);
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email || !studentId) {
      showPopup("❌ Please fill both Email and Student ID.");
      return;
    }

    try {
      const res = await fetch("http://localhost:9700/api/students/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, stId: studentId }),
      });

      const data = await res.json();

      if (res.ok) {
        localStorage.setItem("studentEmail", data.email);
        showPopup(`✅ Login Successful! Welcome ${data.st_name}`);
        setTimeout(() => onLoginSuccess(data.email), 1000);
      } else {
        showPopup(data.message || "❌ Invalid Email or Student ID");
      }
    } catch (error) {
      console.error(error);
      showPopup("❌ Server not reachable");
    }
  };

  return (
    <div className="student-login-popup">
      <form className="login-form" onSubmit={handleLogin}>
        <h2>Student Login</h2>
        {popupMessage && <div className="popup-message">{popupMessage}</div>}

        <input
          type="email"
          placeholder="Enter Email ID"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Enter Student ID"
          value={studentId}
          onChange={(e) => setStudentId(e.target.value)}
          required
        />

        <button type="submit">Login</button>

        {/* Register link */}
        <p className="register-link">
          Don't have an account?{" "}
          <span onClick={onRegisterClick} style={{ cursor: "pointer", color: "blue" }}>
            Register
          </span>
        </p>

        <p className="close-link">
          <span onClick={onClose} style={{ cursor: "pointer", color: "blue" }}>
            Close
          </span>
        </p>
      </form>
    </div>
  );
}

export default StudentLogin;
