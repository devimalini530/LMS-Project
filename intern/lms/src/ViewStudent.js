import React, { useEffect, useState } from "react";
import './ViewStudent.css';

function ViewStudent() {
  const [students, setStudents] = useState([]);
  const [msg, setMsg] = useState("");

  // Fetch all students
  const fetchStudents = async () => {
    try {
      const res = await fetch("http://localhost:9700/api/students/all");
      if (!res.ok) {
        setMsg("Failed to fetch students. Status: " + res.status);
        return;
      }
      const data = await res.json();
      setStudents(data);
    } catch (error) {
      console.error(error);
      setMsg("Server not reachable");
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // Approve student
  const handleApprove = async (id) => {
    try {
      const res = await fetch(`http://localhost:9700/api/students/approve/${id}`, {
        method: "PUT",
      });
      const data = await res.json();
      if (res.ok) {
        setMsg(data.message || "Student approved successfully!");
        setStudents(students.map(s => s.st_id === id ? { ...s, reg_status: 1 } : s));
      } else {
        setMsg(data.message || "Failed to approve student");
      }
    } catch (error) {
      console.error(error);
      setMsg("Server not reachable");
    }
  };

  // Reject student
  const handleReject = async (id) => {
    try {
      const res = await fetch(`http://localhost:9700/api/students/reject/${id}`, {
        method: "PUT",
      });
      const data = await res.json();
      if (res.ok) {
        setMsg(data.message || "Student rejected successfully!");
        setStudents(students.map(s => s.st_id === id ? { ...s, reg_status: -1 } : s));
      } else {
        setMsg(data.message || "Failed to reject student");
      }
    } catch (error) {
      console.error(error);
      setMsg("Server not reachable");
    }
  };

  // Get color based on reg_status
  const getStatusColor = (status) => {
    if (status === 0) return "orange"; // Pending
    if (status === 1) return "green";  // Approved
    if (status === -1) return "red";   // Rejected
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>View Students</h2>
      {msg && <p style={{ color: "blue" }}>{msg}</p>}

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>St ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Password</th>
            <th>Phone</th>
            <th>Course</th>
            <th>Reg Status</th>
            <th>Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.length === 0 ? (
            <tr>
              <td colSpan="11">No students found</td>
            </tr>
          ) : (
            students.map((s) => (
              <tr key={s.st_id}>
                <td>{s.st_id}</td>
                <td>{s.st_name}</td>
                <td>{s.email}</td>
                <td>{s.password}</td>
                <td>{s.phone}</td>
                <td>{s.course}</td>
                <td style={{ color: getStatusColor(s.reg_status), fontWeight: "bold" }}>
                  {s.reg_status === 0 ? "Pending" : s.reg_status === 1 ? "Approved" : "Rejected"}
                </td>
                <td>{s.date_added}</td>
                <td style={{ color: s.reg_status === 1 ? "green" : s.reg_status === -1 ? "red" : "black", fontWeight: "bold" }}>
                  {s.reg_status === 0 && (
                    <>
                      <button onClick={() => handleApprove(s.st_id)}>Approve</button>{" "}
                      <button onClick={() => handleReject(s.st_id)}>Reject</button>
                    </>
                  )}
                  {s.reg_status === 1 && <span>Approved</span>}
                  {s.reg_status === -1 && <span>Rejected</span>}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default ViewStudent;
