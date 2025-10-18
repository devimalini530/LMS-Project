import React, { useState } from "react";
import "./AdminLogin.css";

function AdminLogin({ onLoginSuccess }) {
  const [email, setEmail] = useState("");
  const [admId, setAdmId] = useState("");
  const [popupMessage, setPopupMessage] = useState("");

  const showPopup = (msg) => {
    setPopupMessage(msg);
    setTimeout(() => setPopupMessage(""), 3000);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!email || !admId) {
      showPopup("All fields are required.");
      return;
    }

    try {
      const response = await fetch("http://localhost:9700/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, admId: parseInt(admId) }),
      });

      const data = await response.json();
      if (response.ok) {
        localStorage.setItem("adminEmail", email); // ✅ Admin email store
        showPopup("Login Successful!");
        setTimeout(() => onLoginSuccess(email), 1000);
      } else {
        showPopup(data.message || "Invalid Email or Admin ID");
      }
    } catch (err) {
      console.error(err);
      showPopup("Something went wrong. Try again.");
    }
  };

  return (
    <div className="admin-login-popup">
      <div className="admin-login-form">
        <h2>Admin Login</h2>
        {popupMessage && <div className="popup-message">{popupMessage}</div>}
        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Enter Email ID"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Enter Admin ID"
            value={admId}
            onChange={(e) => setAdmId(e.target.value)}
            required
          />
          <button type="submit">Login</button>
        </form>
      </div>
    </div>
  );
}

export default AdminLogin;
