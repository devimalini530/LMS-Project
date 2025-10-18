import React, { useEffect, useState } from "react";
import "./ViewMaterial.css";

function ViewMaterial() {
  const [materials, setMaterials] = useState([]);

  useEffect(() => {
    fetch("http://localhost:9700/Material/all")
      .then(res => {
        if (!res.ok) throw new Error("Failed to fetch materials");
        return res.json();
      })
      .then(data => setMaterials(data))
      .catch(err => console.error("Error fetching materials:", err));
  }, []);

  const handleViewDocument = (id) => {
    window.open(`http://localhost:9700/Material/file/view/${id}`, "_blank");
  };

  const handleDownloadDocument = (id) => {
    window.open(`http://localhost:9700/Material/file/download/${id}`, "_blank");
  };

  return (
    <div className="view-materials">
      <h2>View Materials</h2>
      <table className="view-material-table">
        <thead>
          <tr>
            <th>Mt ID</th>
            <th>Trainer ID</th>
            <th>Admin ID</th>
            <th>File</th>
            <th>Topic</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {materials.length === 0 ? (
            <tr>
              <td colSpan="6">No materials found</td>
            </tr>
          ) : (
            materials.map(material => (
              <tr key={material.mtId}>
                <td>{material.mtId}</td>
                <td>{material.trainer?.trId}</td>
                <td>{material.admin?.admId}</td>
                <td>{material.mtFile}</td>
                <td>{material.topic}</td>
                <td>
                  <button onClick={() => handleViewDocument(material.mtId)}>View</button>
                  <button onClick={() => handleDownloadDocument(material.mtId)}>Download</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default ViewMaterial;
