import React, { useState } from "react";
import "./StudentRegister.css";

function StudentRegister({ onClose, onRegisterSuccess }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    phone: "",
    course: "",
  });
  const [msg, setMsg] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    const { name, email, password, confirmPassword, phone, course } = formData;

    // Validation
    if (!name || !email || !password || !confirmPassword || !phone || !course) {
      setMsg("❌ Please fill all required fields");
      return;
    }
    if (password !== confirmPassword) {
      setMsg("❌ Passwords do not match");
      return;
    }

    try {
      const response = await fetch("http://localhost:9700/api/students/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          st_name: name,
          email,
          password,
          phone,
          course
        }),
      });

      const data = await response.text(); // Backend returns plain string

      if (response.ok) {
        setMsg(`✅ ${data}`);
        setFormData({
          name: "",
          email: "",
          password: "",
          confirmPassword: "",
          phone: "",
          course: "",
        });
        if (onRegisterSuccess) onRegisterSuccess(data);
      } else {
        setMsg(`❌ ${data || "Something went wrong"}`);
      }
    } catch (error) {
      console.error(error);
      setMsg("❌ Server not reachable");
    }
  };

  return (
    <div className="student-register-popup">
      <form className="register-form" onSubmit={handleRegister}>
        <h2>Student Registration</h2>

        <input type="text" name="name" placeholder="Full Name" value={formData.name} onChange={handleChange} />
        <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} />
        <input type="password" name="password" placeholder="Password" value={formData.password} onChange={handleChange} />
        <input type="password" name="confirmPassword" placeholder="Confirm Password" value={formData.confirmPassword} onChange={handleChange} />
        <input type="text" name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange} />

        <select name="course" value={formData.course} onChange={handleChange} required>
          <option value="">-- Select Course --</option>
          <option value="Java Full Stack">Java Full Stack</option>
          <option value="Java">Java</option>
          <option value="Python Full Stack">Python Full Stack</option>
          <option value="MERN Stack">MERN Stack</option>
          <option value="Data Science">Data Science</option>
          <option value="AWS DevOps">AWS DevOps</option>
          <option value="dsa">dsa</option>
          <option value="ai">ai</option>
        </select>

        <button type="submit">Register</button>

        <p>
          Already have an account?{" "}
          <span onClick={onClose} style={{ color: "blue", cursor: "pointer", textDecoration: "underline" }}>
            Login
          </span>
        </p>

        {msg && <p className="message">{msg}</p>}
      </form>
    </div>
  );
}

export default StudentRegister;
