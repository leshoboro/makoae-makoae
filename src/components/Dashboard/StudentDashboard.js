import React from "react";
import Header from "../Header/Header";
import Sidebar from "../Sidebar/Sidebar";
import "bootstrap/dist/css/bootstrap.min.css";

const StudentDashboard = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  const links = [
    { path: "#", label: "My Courses" },
    { path: "#", label: "Reports" },
    { path: "#", label: "Profile" },
  ];

  return (
    <div className="dashboard-container bg-light min-vh-100">
      <Header user={user} />
      <div className="d-flex">
        <Sidebar links={links} />
        <div className="p-4 flex-grow-1">
          <div className="card shadow-sm p-4">
            <h2 className="mb-3 text-primary">Welcome, {user?.name || "Student"}!</h2>
            <p className="lead">
              Access your courses, view reports, and manage your academic profile below.
            </p>

            <div className="mt-4">
              <button className="btn btn-primary me-3">View My Courses</button>
              <button className="btn btn-outline-secondary">View Reports</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
