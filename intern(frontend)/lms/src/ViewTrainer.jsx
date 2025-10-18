import React, { useState, useEffect } from "react";
import "./ViewTrainer.css";

function ViewTrainer() {
  const [trainers, setTrainers] = useState([]);
  const [editingTrainerId, setEditingTrainerId] = useState(null);
  const [editedTrainer, setEditedTrainer] = useState({
    trName: "",
    email: "",
    course: "",
    subject: "",
    status: "",
  });

  // Fetch trainers from backend
  useEffect(() => {
    fetch("http://localhost:9700/api/trainers")
      .then((res) => res.json())
      .then((data) => setTrainers(data))
      .catch((err) => console.error("Error fetching trainers:", err));
  }, []);

  // Handle edit click
  const handleEdit = (trainer) => {
    setEditingTrainerId(trainer.trId);
    setEditedTrainer({
      trName: trainer.trName,
      email: trainer.email,
      course: trainer.course,
      subject: trainer.subject,
      status: trainer.status,
    });
  };

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditedTrainer((prev) => ({ ...prev, [name]: value }));
  };

  // Handle save (update trainer)
  const handleSave = (id) => {
    fetch(`http://localhost:9700/api/trainers/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...editedTrainer, trId: id }),
    })
      .then((res) => {
        if (res.ok) {
          setTrainers((prev) =>
            prev.map((t) =>
              t.trId === id ? { ...t, ...editedTrainer } : t
            )
          );
          setEditingTrainerId(null);
          alert("Trainer updated!");
        } else {
          alert("Error updating trainer");
        }
      })
      .catch((err) => console.error("Error saving trainer:", err));
  };

  // Handle delete
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this trainer?")) {
      fetch(`http://localhost:9700/api/trainers/${id}`, { method: "DELETE" })
        .then((res) => {
          if (res.ok) {
            setTrainers((prev) => prev.filter((t) => t.trId !== id));
            alert("Trainer deleted!");
          } else {
            alert("Error deleting trainer");
          }
        })
        .catch((err) => console.error("Error deleting trainer:", err));
    }
  };

  return (
    <div className="view-trainer-container">
      <h2>Trainer List</h2>
      <table>
        <thead>
          <tr>
            <th>Trainer ID</th>
            <th>Name</th>
            <th>Email ID</th>
            <th>Course</th>
            <th>Subject</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {trainers.length === 0 && (
            <tr>
              <td colSpan="7" style={{ textAlign: "center" }}>
                No trainers found
              </td>
            </tr>
          )}
          {trainers.map((t) => (
            <tr key={t.trId}>
              <td>{t.trId}</td>
              <td>
                {editingTrainerId === t.trId ? (
                  <input
                    name="trName"
                    value={editedTrainer.trName}
                    onChange={handleChange}
                  />
                ) : (
                  t.trName
                )}
              </td>
              <td>
                {editingTrainerId === t.trId ? (
                  <input
                    name="email"
                    value={editedTrainer.email}
                    onChange={handleChange}
                  />
                ) : (
                  t.email
                )}
              </td>
              <td>
                {editingTrainerId === t.trId ? (
                  <input
                    name="course"
                    value={editedTrainer.course}
                    onChange={handleChange}
                  />
                ) : (
                  t.course
                )}
              </td>
              <td>
                {editingTrainerId === t.trId ? (
                  <input
                    name="subject"
                    value={editedTrainer.subject}
                    onChange={handleChange}
                  />
                ) : (
                  t.subject
                )}
              </td>
              <td>
                {editingTrainerId === t.trId ? (
                  <select
                    name="status"
                    value={editedTrainer.status}
                    onChange={handleChange}
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                ) : (
                  t.status
                )}
              </td>
              <td>
                {editingTrainerId === t.trId ? (
                  <button onClick={() => handleSave(t.trId)}>Save</button>
                ) : (
                  <>
                    <button onClick={() => handleEdit(t)}>Edit</button>
                    <button onClick={() => handleDelete(t.trId)}>Delete</button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export default ViewTrainer;
