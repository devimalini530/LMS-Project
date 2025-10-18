import React, { useState, useEffect } from "react";
import "./TrainerDashboard.css";
import Dashboard from "./Dashboard";
import ViewStudents from "./ViewStudent";
import AddReport from "./AddReport";
import ViewReport from "./ViewReport";
import AddMaterial from "./AddMaterial";
import ViewMaterial from "./ViewMaterial";

const TrainerDashboard = ({ email: propEmail, onLogout }) => {
  const [section, setSection] = useState("dashboard");
  const [email, setEmail] = useState("");

  // Get email from prop or localStorage
  useEffect(() => {
    const storedEmail = localStorage.getItem("trainerEmail");
    setEmail(propEmail || storedEmail || "");
  }, [propEmail]);

  const firstLetter = email ? email.charAt(0).toUpperCase() : "";

  return (
    <div className="trainer-dashboard-container">
      {/* Sidebar */}
      <div className="sidebar">
        <h2 className="sidebar-title">Trainer Panel</h2>
        <button className="btn" onClick={() => setSection("dashboard")}>Dashboard</button>
        <button className="btn" onClick={() => setSection("viewStudents")}>View Students</button>
        <button className="btn" onClick={() => setSection("addReport")}>Add Report</button>
        <button className="btn" onClick={() => setSection("viewReport")}>View Reports</button>
        <button className="btn" onClick={() => setSection("addMaterial")}>Add Material</button>
        <button className="btn" onClick={() => setSection("viewMaterial")}>View Material</button>
        <button className="btn logout" onClick={onLogout}>Logout</button>
      </div>

      {/* Main Content */}
      <div className="main-content">
        {/* Top-right email display */}
        <div
          className="email-display"
          style={{
            display: "flex",
           alignItems: "center",
           justifyContent: "flex-end", 
           position: "absolute",       
           top: "10px",                
           right: "20px",              
           gap: "5px",
          }}
        >
          <div
            className="circle"
            style={{
              width: "20px",
              height: "20px",
              borderRadius: "50%",
              background: "blue",
              color: "white",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              fontSize: "12px",
            }}
          >
            {firstLetter}
          </div>
          <span className="email-text">{email}</span>
        </div>

        {/* Sections */}
        {section === "dashboard" && <Dashboard />}
        {section === "viewStudents" && <ViewStudents />}
        {section === "addReport" && <AddReport />}
        {section === "viewReport" && <ViewReport />}
        {section === "addMaterial" && <AddMaterial />}
        {section === "viewMaterial" && <ViewMaterial />}
      </div>
    </div>
  );
};

export default TrainerDashboard;
