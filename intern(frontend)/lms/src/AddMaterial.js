import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./AddMaterial.css";

function AddMaterial() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    trainerId: "",
    adminId: "",
    name: "",
    course: "",
    subject: "",
    materialTitle: "",
    topic: "",
    materialFile: null,
  });

  useEffect(() => {
    const trainerId = localStorage.getItem("trainerId");
    console.log("Trainer ID from localStorage:", trainerId); // Debug
    if (trainerId) {
      axios
        .get(`http://localhost:9700/api/trainers/${trainerId}`)
        .then((res) => {
          console.log("Trainer API response:", res.data);
          const { trName, course, subject, admin } = res.data;
          setForm((prev) => ({
            ...prev,
            trainerId,
            adminId: admin?.admId || "",
            name: trName,
            course,
            subject,
          }));
        })
        .catch((err) => console.error("Error fetching trainer data:", err));
    }
  }, []);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "materialFile") {
      setForm((prev) => ({ ...prev, materialFile: files[0] }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.materialFile) {
      alert("Please upload a material file (PDF).");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("mtFile", form.materialTitle);
      formData.append("topic", form.topic);
      formData.append("trainerId", form.trainerId);
      formData.append("adminId", form.adminId);
      formData.append("file", form.materialFile);

      // ✅ Debug: print FormData
      console.log("=== FormData to send ===");
      for (let pair of formData.entries()) {
        console.log(pair[0], pair[1]);
      }

      const response = await axios.post(
        "http://localhost:9700/Material/add",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      console.log("Upload successful:", response.data);
      alert(`Material uploaded successfully: ${response.data.mtFile}`);
      navigate("/Viewmaterial");
    } catch (err) {
      console.error(
        "Upload failed:",
        err.response ? err.response.data : err.message
      );
      alert("Upload failed. Please check the console for more details.");
    }
  };

  const handleCancel = () => navigate("/trainerpanel");

  return (
    <form className="trainer-form" onSubmit={handleSubmit}>
      <div className="form-header">
        <p>ADD MATERIAL</p>
      </div>
      <input
        type="text"
        name="name"
        value={form.name}
        readOnly
        placeholder="Trainer Name"
      />
      <input
        type="text"
        name="course"
        value={form.course}
        readOnly
        placeholder="Course"
      />
      <input
        type="text"
        name="subject"
        value={form.subject}
        readOnly
        placeholder="Subject"
      />
      <input
        type="text"
        name="materialTitle"
        value={form.materialTitle}
        onChange={handleChange}
        placeholder="Material Title"
        required
      />
      <input
        type="text"
        name="topic"
        value={form.topic}
        onChange={handleChange}
        placeholder="Topic"
        required
      />
      <input
        type="file"
        name="materialFile"
        accept="application/pdf"
        onChange={handleChange}
        required
      />
      <div className="buttonrow">
        <button type="submit" className="add-button">
          Upload
        </button>
        <button type="button" className="cancel-button" onClick={handleCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
}

export default AddMaterial;
