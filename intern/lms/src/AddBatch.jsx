import React, { useState, useEffect } from "react";
import axios from "axios";
import "./AddBatch.css";

const AddBatch = () => {
  const [trainerList, setTrainerList] = useState([]);
  const [formData, setFormData] = useState({
    numBatches: 1,
    trainerId: "",
    course: "",
    subject: "",
  });
  const [batches, setBatches] = useState([]);
  const [showTablePage, setShowTablePage] = useState(false);

  // Load trainers from backend
  useEffect(() => {
    axios
      .get("http://localhost:9700/api/trainers")
      .then((res) => setTrainerList(res.data))
      .catch((err) => console.error("Error fetching trainers:", err));
  }, []);

  // Handle form changes
  const handleFormChange = (field, value) => {
    const updatedForm = { ...formData, [field]: value };

    if (field === "trainerId") {
      const trainer = trainerList.find((t) => t.trId === parseInt(value));
      if (trainer) {
        updatedForm.course = trainer.course || "";
        updatedForm.subject = trainer.subject || "";
      } else {
        updatedForm.course = "";
        updatedForm.subject = "";
      }
    }

    setFormData(updatedForm);
  };

  // Generate batch table
  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.trainerId) return alert("Select a trainer first.");

    const trainer = trainerList.find((t) => t.trId === parseInt(formData.trainerId));

    const newBatches = Array.from({ length: formData.numBatches }, () => ({
      batchName: "",
      trainer: { trId: trainer.trId },
      startDate: "",
      endDate: "",
      classStart: "",
      classEnd: "",
      course: formData.course,
      subject: formData.subject,
      admin: { admId: parseInt(localStorage.getItem("adminId")) || 101 }, // fallback adminId
    }));

    setBatches(newBatches);
    setShowTablePage(true);
  };

  // Handle table input changes
  const handleBatchChange = (index, field, value) => {
    const updatedBatches = [...batches];
    updatedBatches[index][field] = value;
    setBatches(updatedBatches);
  };

  // Save all batches to backend
  const handleSaveBatches = async () => {
    if (!batches.length) return;

    try {
      await axios.post("http://localhost:9700/api/batches/save", batches, {
        headers: { "Content-Type": "application/json" },
      });

      alert("✅ Batches saved successfully!");
      setBatches([]);
      setFormData({ numBatches: 1, trainerId: "", course: "", subject: "" });
      setShowTablePage(false);
    } catch (err) {
      console.error("Failed to save batches:", err);
      alert("❌ Failed to save batches. Check console.");
    }
  };

  const handleBack = () => setShowTablePage(false);

  return (
    <div className="add-batch-container">
      <h2>Add Batches</h2>

      {!showTablePage && (
        <form onSubmit={handleFormSubmit} className="add-batch-form-card">
          <div className="form-group">
            <label>Number of Batches</label>
            <input
              type="number"
              min="1"
              value={formData.numBatches}
              onChange={(e) =>
                handleFormChange("numBatches", parseInt(e.target.value) || 1)
              }
              required
            />
          </div>
          <div className="form-group">
            <label>Trainer Email</label>
            <select
              value={formData.trainerId}
              onChange={(e) => handleFormChange("trainerId", e.target.value)}
              required
            >
              <option value="">Select Trainer</option>
              {trainerList.map((trainer) => (
                <option key={trainer.trId} value={trainer.trId}>
                  {trainer.email}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Course</label>
            <input type="text" value={formData.course} readOnly />
          </div>

          <div className="form-group">
            <label>Subject</label>
            <input type="text" value={formData.subject} readOnly />
          </div>
          <button type="submit" className="submit-btn">
             Add Batch 
          </button>
        </form>
      )}

      {showTablePage && (
        <div className="batch-table-container">
          <div className="table-header">
            <span className="back-btn" onClick={handleBack}>
              &#8592; Back
            </span>
            <h3>Batch Table</h3>
          </div>

          <table>
            <thead>
              <tr>
                <th>Batch Name</th>
                <th>Start Date</th>
                <th>End Date</th>
                <th>Class Start</th>
                <th>Class End</th>
                <th>Course</th>
                <th>Subject</th>
              </tr>
            </thead>
            <tbody>
              {batches.map((batch, index) => (
                <tr key={index}>
                  <td>
                    <input
                      type="text"
                      value={batch.batchName}
                      onChange={(e) =>
                        handleBatchChange(index, "batchName", e.target.value)
                      }
                    />
                  </td>
                  <td>
                    <input
                      type="date"
                      value={batch.startDate}
                      onChange={(e) =>
                        handleBatchChange(index, "startDate", e.target.value)
                      }
                    />
                  </td>
                  <td>
                    <input
                      type="date"
                      value={batch.endDate}
                      onChange={(e) =>
                        handleBatchChange(index, "endDate", e.target.value)
                      }
                    />
                  </td>
                  <td>
                    <input
                      type="time"
                      value={batch.classStart}
                      onChange={(e) =>
                        handleBatchChange(index, "classStart", e.target.value)
                      }
                    />
                  </td>
                  <td>
                    <input
                      type="time"
                      value={batch.classEnd}
                      onChange={(e) =>
                        handleBatchChange(index, "classEnd", e.target.value)
                      }
                    />
                  </td>
                  <td>{batch.course}</td>
                  <td>{batch.subject}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <button className="submit-btn" onClick={handleSaveBatches}>
            Submit Batches
          </button>
        </div>
      )}
    </div>
  );
};

export default AddBatch;
