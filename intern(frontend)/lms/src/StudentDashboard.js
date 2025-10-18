import React, { useState, useEffect } from "react";
import "./StudentDashboard.css";
import ViewBatches from "./ViewBatch";
import ViewMaterials from "./ViewMaterial";
import axios from "axios";

const StudentDashboard = ({ email: propEmail, onLogout }) => {
  const [section, setSection] = useState("dashboard");
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState("");

  // Fetch email from props or localStorage
  useEffect(() => {
    const storedEmail = localStorage.getItem("studentEmail");
    setEmail(propEmail || storedEmail || "");
  }, [propEmail]);

  // Fetch student details
  useEffect(() => {
    if (email) fetchStudentDetails(email);
  }, [email]);

  const fetchStudentDetails = async (studentEmail) => {
    try {
      const response = await axios.get(
        `http://localhost:9700/api/students/profile/${studentEmail}`
      );
      setStudent(response.data);
    } catch (error) {
      console.error("Error fetching student details:", error);
    } finally {
      setLoading(false);
    }
  };

  const firstLetter = email ? email.charAt(0).toUpperCase() : "";

  return (
    <div className="student-dashboard-container">
      {/* Sidebar */}
      <div className="sidebar">
        <h2 className="sidebar-title">Student Panel</h2>
        <button onClick={() => setSection("dashboard")}>Dashboard</button>
        <button onClick={() => setSection("viewBatches")}>View Batches</button>
        <button onClick={() => setSection("viewMaterials")}>View Materials</button>
        <button className="logout" onClick={onLogout}>Logout</button>
      </div>

      {/* Main Content */}
      <div className="main-content">
        {/* Top-right email + circle */}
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
        {section === "dashboard" && (
          <>
            <h2>Welcome to Student Dashboard</h2>
            {loading ? (
              <p>Loading student details...</p>
            ) : student ? (
              <div>
                <p><strong>Name:</strong> {student.st_name}</p>
                <p><strong>Email:</strong> {student.email}</p>
                <p><strong>Phone:</strong> {student.phone}</p>
                <p><strong>Course:</strong> {student.course}</p>
                <p>
                  <strong>Registration Status:</strong>{" "}
                  {student.reg_status === 1 ? "Approved" : "Pending"}
                </p>
                <p>
                  <strong>Date Added:</strong>{" "}
                  {new Date(student.date_added).toLocaleDateString()}
                </p>
              </div>
            ) : (
              <p style={{ color: "blue" }}>
                Select an option from the left menu to proceed.
              </p>
            )}
          </>
        )}

        {section === "viewBatches" && <ViewBatches />}
        {section === "viewMaterials" && <ViewMaterials />}
      </div>
    </div>
  );
};

export default StudentDashboard;
