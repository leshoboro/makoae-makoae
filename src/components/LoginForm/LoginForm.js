import React, { useState } from "react";
import axios from "axios";
import RegistrationForm from "../RegistrationForm/RegistrationForm";
import "bootstrap/dist/css/bootstrap.min.css";

const LoginForm = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("student");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState("");
  const [showRegister, setShowRegister] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", {
        email,
        password,
        role,
      });

      if (res.data.success) {
        setIsLoggedIn(true);
        setUserName(res.data.user.name);
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("role", role);
      } else {
        alert("❌ " + (res.data.message || "Invalid credentials"));
      }
    } catch (err) {
      console.error(err);
      alert("❌ " + (err.response?.data?.message || "Login failed"));
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    setIsLoggedIn(false);
    setUserName("");
  };

  if (isLoggedIn) {
    return (
      <div className="container mt-5 text-center">
        <h2>Welcome, {userName}!</h2>
        <p>You are logged in as <strong>{role}</strong>.</p>
        <button className="btn btn-danger mt-3" onClick={handleLogout}>
          Logout
        </button>
      </div>
    );
  }

  if (showRegister) {
    return <RegistrationForm onBackToLogin={() => setShowRegister(false)} />;
  }

  return (
    <div className="container mt-5 col-md-6 shadow p-4 rounded">
      <h3 className="text-center mb-4">Login</h3>
      <form onSubmit={handleLogin}>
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

        <button type="submit" className="btn btn-primary w-100">
          Login
        </button>

        <p className="mt-3 text-center">
          Don't have an account?{" "}
          <span
            className="text-primary"
            style={{ cursor: "pointer" }}
            onClick={() => setShowRegister(true)}
          >
            Register here
          </span>
        </p>
      </form>
    </div>
  );
};

export default LoginForm;
