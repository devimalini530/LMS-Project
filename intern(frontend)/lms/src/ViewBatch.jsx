import React, { useState, useEffect } from "react";
import axios from "axios";
import "./ViewBatch.css";
const ViewBatch = () => {
  const [batches, setBatches] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const [updatedBatch, setUpdatedBatch] = useState({});
  // Fetch all batches
  const fetchBatches = async () => {
    try {
      const response = await axios.get("http://localhost:9700/api/batches/all");
      setBatches(response.data);
    } catch (err) {
      console.error("Failed to fetch batches:", err);
    }
  };
  useEffect(() => {
    fetchBatches();
  }, []);
  // Input change handler
  const handleInputChange = (field, value) => {
    setUpdatedBatch({ ...updatedBatch, [field]: value });
  };
  // Edit row
  const handleEdit = (index) => {
    setEditIndex(index);
    setUpdatedBatch({ ...batches[index] });
  };
  // Save updated batch
  const handleSave = async (index) => {
    try {
      const batchId = updatedBatch.btId;
      await axios.put(
        `http://localhost:9700/api/batches/update/${batchId}`,
        updatedBatch,
        {
          headers: { "Content-Type": "application/json" },
        }
      );
      const updatedBatches = [...batches];
      updatedBatches[index] = updatedBatch;
      setBatches(updatedBatches);
      setEditIndex(null);
      alert("✅ Batch updated successfully!");
    } catch (err) {
      console.error("Failed to update batch:", err);
      alert("❌ Failed to update batch");
    }
  };
  // Delete batch
  const handleDelete = async (batchId) => {
    if (!window.confirm("Are you sure you want to delete this batch?")) return;
    try {
      await axios.delete(`http://localhost:9700/api/batches/delete/${batchId}`);
      setBatches(batches.filter((batch) => batch.btId !== batchId));
      alert("🗑️ Batch deleted successfully!");
    } catch (err) {
      console.error("Failed to delete batch:", err);
      alert("❌ Failed to delete batch");
    }
  };
  return (
    <div className="view-batch-container">
      <h2>View Batches</h2>
      <table>
        <thead>
          <tr>
            <th>Batch Name</th>
            <th>Trainer ID</th>
            <th>Course</th>
            <th>Subject</th>
            <th>Start Date</th>
            <th>End Date</th>
            <th>Start Time</th>
            <th>End Time</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {batches.map((batch, index) => (
            <tr key={batch.btId}>
              {/* Batch Name */}
              <td>
                {editIndex === index ? (
                  <input
                    type="text"
                    value={updatedBatch.batchName}
                    onChange={(e) =>
                      handleInputChange("batchName", e.target.value)
                    }
                  />
                ) : (
                  batch.batchName
                )}
              </td>
              {/* Trainer ID (not editable) */}
              <td>{batch.trainer?.trId}</td>
              {/* Course */}
              <td>{batch.course}</td>
              {/* Subject */}
              <td>{batch.subject}</td>
              {/* Start Date */}
              <td>
                {editIndex === index ? (
                  <input
                    type="date"
                    value={updatedBatch.startDate}
                    onChange={(e) =>
                      handleInputChange("startDate", e.target.value)
                    }
                  />
                ) : (
                  batch.startDate
                )}
              </td>
              {/* End Date */}
              <td>
                {editIndex === index ? (
                  <input
                    type="date"
                    value={updatedBatch.endDate}
                    onChange={(e) =>
                      handleInputChange("endDate", e.target.value)
                    }
                  />
                ) : (
                  batch.endDate
                )}
              </td>
              {/* Start Time */}
              <td>
                {editIndex === index ? (
                  <input
                    type="time"
                    value={updatedBatch.classStart}
                    onChange={(e) =>
                      handleInputChange("classStart", e.target.value)
                    }
                  />
                ) : (
                  batch.classStart
                )}
              </td>
              {/* End Time */}
              <td>
                {editIndex === index ? (
                  <input
                    type="time"
                    value={updatedBatch.classEnd}
                    onChange={(e) =>
                      handleInputChange("classEnd", e.target.value)
                    }
                  />
                ) : (
                  batch.classEnd
                )}
              </td>
              {/* Action Buttons */}
              <td>
                {editIndex === index ? (
                  <div className="btn-group">
                    <button
                      className="save-btn"
                      onClick={() => handleSave(index)}
                    >
                      Save
                    </button>
                    <button
                      className="cancel-btn"
                      onClick={() => setEditIndex(null)}
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <div className="btn-group">
                    <button
                      className="edit-btn"
                      onClick={() => handleEdit(index)}
                    >
                      Edit
                    </button>
                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(batch.btId)}
                    >
                      Delete
                    </button>
                  </div>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
export default ViewBatch;
