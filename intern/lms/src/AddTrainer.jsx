import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./AddTrainer.css";

function AddTrainer() {
  const [trainer, setTrainer] = useState({
    trName: "",
    email: "",
    course: "",
    subject: "",
    status: "",
  });
  const navigate = useNavigate();
  const { id } = useParams();

  // Fetch trainer if editing
  useEffect(() => {
    if (id) {
      fetch(`http://localhost:9700/api/trainers/${id}`)
        .then((res) => res.json())
        .then((data) => setTrainer(data))
        .catch((err) => console.error("Error fetching trainer:", err));
    }
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTrainer({ ...trainer, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const url = id
      ? `http://localhost:9700/api/trainers/${id}` // Update
      : "http://localhost:9700/api/trainers"; // Add new

    const method = id ? "PUT" : "POST";

    fetch(url, {
      method: method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(trainer),
    })
      .then((res) => {
        if (res.ok) {
          alert(id ? "Trainer updated!" : "Trainer added!");
          navigate("/view-trainers");
        } else {
          alert("Something went wrong!");
        }
      })
      .catch((err) => console.error("Error saving trainer:", err));
  };

  return (
    <div className="add-trainer-form">
      <h2>{id ? "Update Trainer" : "Add Trainer"}</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="trName"
          value={trainer.trName}
          onChange={handleChange}
          placeholder="Trainer Name"
          required
        />
        <input
          type="email"
          name="email"
          value={trainer.email}
          onChange={handleChange}
          placeholder="Email ID"
          required
        />
        <input
          type="text"
          name="course"
          value={trainer.course}
          onChange={handleChange}
          placeholder="Course"
        />
        <input
          type="text"
          name="subject"
          value={trainer.subject}
          onChange={handleChange}
          placeholder="Subject"
        />
        <select
          name="status"
          value={trainer.status}
          onChange={handleChange}
          required
        >
          <option value="">Select Status</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
        <button type="submit">{id ? "Update" : "Add"}</button>
      </form>
    </div>
  );
}

export default AddTrainer;
