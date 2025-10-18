import React, { useEffect, useState } from "react";
import axios from "axios";
import "./ViewReport.css";

function ViewReport() {
  const [reports, setReports] = useState([]);
  const [editingReportId, setEditingReportId] = useState(null);
  const [editedReport, setEditedReport] = useState({ batchName: "", report: "" });

  // Fetch all reports
  useEffect(() => {
    const fetchReports = async () => {
      try {
        const response = await axios.get("http://localhost:9700/api/reports/all");
        console.log("Reports fetched:", response.data);
        setReports(response.data);
      } catch (error) {
        console.error("Error fetching reports:", error);
      }
    };
    fetchReports();
  }, []);

  // Handle Edit button
  const handleEdit = (report) => {
    setEditingReportId(report.sno);
    setEditedReport({
      batchName: report.batchName,
      report: report.report,
    });
  };

  // Handle Input Change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditedReport((prev) => ({ ...prev, [name]: value }));
  };

  // Save updated report
  const handleSave = async (id) => {
    try {
      await axios.put(`http://localhost:9700/api/reports/update/${id}`, {
        ...reports.find((r) => r.sno === id),
        batchName: editedReport.batchName,
        report: editedReport.report,
      });

      setReports((prev) =>
        prev.map((r) =>
          r.sno === id
            ? { ...r, batchName: editedReport.batchName, report: editedReport.report }
            : r
        )
      );

      setEditingReportId(null);
      alert("✅ Report updated successfully!");
    } catch (error) {
      console.error("Error updating report:", error);
      alert("❌ Failed to update report.");
    }
  };

  // Delete report
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this report?");
    if (!confirmDelete) return;

    try {
      await axios.delete(`http://localhost:9700/api/reports/delete/${id}`);
      setReports((prev) => prev.filter((r) => r.sno !== id));
      alert("🗑️ Report deleted successfully!");
    } catch (error) {
      console.error("Error deleting report:", error);
      alert("❌ Failed to delete report.");
    }
  };

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">All Reports</h2>
      <table className="table-auto border-collapse border border-gray-400 w-full">
        <thead>
          <tr className="bg-gray-200">
            <th className="border p-2">S.No</th>
            <th className="border p-2">Batch Name</th>
            <th className="border p-2">Report</th>
            <th className="border p-2">Admin ID</th>
            <th className="border p-2">Trainer ID</th>
            <th className="border p-2">Batch ID</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {reports.map((report, index) => (
            <tr key={report.sno}>
              <td className="border p-2">{index + 1}</td>
              <td className="border p-2">
                {editingReportId === report.sno ? (
                  <input
                    type="text"
                    name="batchName"
                    value={editedReport.batchName}
                    onChange={handleChange}
                    className="border p-1"
                  />
                ) : (
                  report.batchName
                )}
              </td>
              <td className="border p-2">
                {editingReportId === report.sno ? (
                  <input
                    type="text"
                    name="report"
                    value={editedReport.report}
                    onChange={handleChange}
                    className="border p-1 w-full"
                  />
                ) : (
                  report.report
                )}
              </td>
              <td className="border p-2">{report.admin?.admId}</td>
              <td className="border p-2">{report.trainer?.trId}</td>
              <td className="border p-2">{report.batch?.btId}</td>
              <td className="border p-2">
                {editingReportId === report.sno ? (
                  <>
                    <button
                      onClick={() => handleSave(report.sno)}
                      className="bg-green-500 text-white px-2 py-1 rounded mr-2"
                    >
                      Save
                    </button>
                    <button
                      onClick={() => setEditingReportId(null)}
                      className="bg-gray-500 text-white px-2 py-1 rounded"
                    >
                      Cancel
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => handleEdit(report)}
                      className="bg-blue-500 text-white px-2 py-1 rounded mr-2"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(report.sno)}
                      className="bg-red-500 text-white px-2 py-1 rounded"
                    >
                      Delete
                    </button>
                  </>
                )}
              </td>
            </tr>
          ))}
          {reports.length === 0 && (
            <tr>
              <td colSpan="7" className="text-center p-4">
                No reports available
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default ViewReport;
