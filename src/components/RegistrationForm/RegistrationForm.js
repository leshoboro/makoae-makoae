import React, { useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";

const RegistrationForm = ({ onBackToLogin }) => {
  const [role, setRole] = useState("student");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [faculty, setFaculty] = useState("");
  const [course, setCourse] = useState("");
  const [year, setYear] = useState("");
  const [semester, setSemester] = useState("");
  const [modules, setModules] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:5000/api/auth/register", {
        name,
        email,
        password,
        role,
        faculty,
        course,
        year,
        semester,
        modules,
      });

      if (res.data.success) {
        alert("✅ Registration successful! You can now login.");
        onBackToLogin();
      } else {
        alert("❌ " + (res.data.message || "Registration failed!"));
      }
    } catch (err) {
      console.error(err);
      alert("❌ " + (err.response?.data?.message || "Error registering user."));
    }
  };

  return (
    <div className="container mt-5 col-md-8 shadow p-4 rounded">
      <h3 className="text-center mb-4">Register New Account</h3>
      <form onSubmit={handleRegister}>
        <div className="mb-3">
          <label className="form-label">Full Name</label>
          <input
            type="text"
            className="form-control"
            placeholder="Enter full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            type="email"
            className="form-control"
            placeholder="Enter email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Password</label>
          <input
            type="password"
            className="form-control"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Role</label>
          <select
            className="form-select"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="student">Student</option>
            <option value="lecturer">Lecturer</option>
          </select>
        </div>

        <div className="mb-3">
          <label className="form-label">Faculty</label>
          <select
            className="form-select"
            value={faculty}
            onChange={(e) => setFaculty(e.target.value)}
            required
          >
            <option value="">-- Select Faculty --</option>
            <option value="ICT">ICT</option>
            <option value="Business">Business</option>
          </select>
        </div>

        {role === "student" && (
          <>
            <div className="mb-3">
              <label className="form-label">Course</label>
              <select
                className="form-select"
                value={course}
                onChange={(e) => setCourse(e.target.value)}
                required
              >
                <option value="">-- Select Course --</option>
                <option value="Diploma IT">Diploma IT</option>
                <option value="BSc BIT">BSc BIT</option>
              </select>
            </div>

            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label">Year</label>
                <select
                  className="form-select"
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  required
                >
                  <option value="">-- Select Year --</option>
                  <option value="1">Year 1</option>
                  <option value="2">Year 2</option>
                  <option value="3">Year 3</option>
                </select>
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Semester</label>
                <select
                  className="form-select"
                  value={semester}
                  onChange={(e) => setSemester(e.target.value)}
                  required
                >
                  <option value="">-- Select Semester --</option>
                  <option value="1">Semester 1</option>
                  <option value="2">Semester 2</option>
                </select>
              </div>
            </div>
          </>
        )}

        {role === "lecturer" && (
          <div className="mb-3">
            <label className="form-label">Modules / Courses Taught</label>
            <input
              type="text"
              className="form-control"
              placeholder="Enter modules separated by commas"
              value={modules}
              onChange={(e) => setModules(e.target.value)}
              required
            />
          </div>
        )}

        <div className="d-flex justify-content-between">
          <button type="submit" className="btn btn-success">
            Register
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onBackToLogin}
          >
            Back to Login
          </button>
        </div>
      </form>
    </div>
  );
};

export default RegistrationForm;
