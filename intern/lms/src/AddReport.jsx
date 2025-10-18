import React, { useState, useEffect } from "react";
import axios from "axios";
import "./AddReport.css";

const AddReport = () => {
  const [batches, setBatches] = useState([]);
  const [formData, setFormData] = useState({ batchId: "", report: "" });

  // Fetch all batches
  useEffect(() => {
    const fetchBatches = async () => {
      try {
        const res = await axios.get("http://localhost:9700/api/batches/all");
        setBatches(res.data);
      } catch (err) {
        console.error("Failed to fetch batches:", err);
      }
    };
    fetchBatches();
  }, []);

  const handleChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.batchId || !formData.report) {
      return alert("Please select batch and enter report.");
    }

    const selectedBatch = batches.find(
      (b) => b.btId === parseInt(formData.batchId)
    );

    if (!selectedBatch) return alert("Invalid batch selected");

    const payload = {
      batchName: selectedBatch.batchName,
      report: formData.report,
      trainer: { trId: selectedBatch.trainer.trId },
      admin: { admId: selectedBatch.admin.admId },
      batch: { btId: selectedBatch.btId },
    };

    try {
      await axios.post("http://localhost:9700/api/reports/save", payload);
      alert("Report saved successfully!");
      setFormData({ batchId: "", report: "" });
    } catch (err) {
      console.error("Failed to save report:", err);
      alert("Failed to save report.");
    }
  };

  return (
    <div className="add-report-container">
      <h2>Add Report</h2>
      <form onSubmit={handleSubmit}>
        <table className="report-table" border="1" cellPadding="8">
          <thead>
            <tr>
              <th>Batch Name</th>
              <th>Report</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <select
                  value={formData.batchId}
                  onChange={(e) => handleChange("batchId", e.target.value)}
                  required
                >
                  <option value="">Select Batch</option>
                  {batches.length > 0 ? (
                    batches.map((batch) => (
                      <option key={batch.btId} value={batch.btId}>
                        {batch.batchName}
                      </option>
                    ))
                  ) : (
                    <option disabled>No batches available</option>
                  )}
                </select>
              </td>
              <td>
                <input
                  type="text"
                  value={formData.report}
                  onChange={(e) => handleChange("report", e.target.value)}
                  placeholder="Enter report"
                  required
                />
              </td>
            </tr>
          </tbody>
        </table>
        <br />
        <button type="submit" className="submit-btn">
          Submit Report
        </button>
      </form>
    </div>
  );
};

export default AddReport;
