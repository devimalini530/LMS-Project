import React, { useState, useEffect } from "react";
import "./AdminDashboard.css";
import AddBatch from "./AddBatch";
import ViewBatch from "./ViewBatch";
import ViewStudent from "./ViewStudent";
import AddTrainer from "./AddTrainer";
import ViewTrainer from "./ViewTrainer";
import ViewReport from "./ViewReport";
import ViewMaterial from "./ViewMaterial";

const AdminDashboard = ({ onLogout }) => {
  const [activeSection, setActiveSection] = useState("dashboard");
  const [email, setEmail] = useState("");

  useEffect(() => {
    const storedEmail = localStorage.getItem("adminEmail"); // ✅ Only admin
    setEmail(storedEmail || "");
  }, []);

  const firstLetter = email ? email.charAt(0).toUpperCase() : "";

  return (
    <div className="admin-dashboard">
      <div className="sidebar">
        <h2>Admin Panel</h2>
        <button onClick={() => setActiveSection("dashboard")}>Dashboard</button>
        <button onClick={() => setActiveSection("batch")}>Add Batch</button>
        <button onClick={() => setActiveSection("view batch")}>View Batch</button>
        <button onClick={() => setActiveSection("add")}>Add Trainer</button>
        <button onClick={() => setActiveSection("view")}>View Trainer</button>
        <button onClick={() => setActiveSection("display")}>View Reports</button>
        <button onClick={() => setActiveSection("material")}>View Material</button>
        <button onClick={() => setActiveSection("student")}>View Student</button>
        <button className="logout" onClick={onLogout}>Logout</button>
      </div>

      <div className="main-content">
        {/* Email top right */}
        <div style={{ 
          display: "flex",
           alignItems: "center",
           justifyContent: "flex-end", 
           position: "absolute",       
           top: "10px",                
           right: "20px",              
           gap: "5px", 
          }}>
          <div style={{
            width: "20px",
            height: "20px",
            borderRadius: "50%",
            background: "blue",
            color: "white",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            fontSize: "12px",
          }}>{firstLetter}</div>
          <span>{email}</span>
        </div>

        {activeSection === "dashboard" && <h2>Welcome to Admin Dashboard</h2>}
        {activeSection === "batch" && <AddBatch />}
        {activeSection === "view batch" && <ViewBatch />}
        {activeSection === "add" && <AddTrainer />}
        {activeSection === "view" && <ViewTrainer />}
        {activeSection === "display" && <ViewReport />}
        {activeSection === "material" && <ViewMaterial />}
        {activeSection === "student" && <ViewStudent />}
      </div>
    </div>
  );
};

export default AdminDashboard;
