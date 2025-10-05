import React from "react";
import Header from "../Header/Header";
import Sidebar from "../Sidebar/Sidebar";

import "bootstrap/dist/css/bootstrap.min.css";

const LecturerDashboard = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  const links = [
    { path: "#", label: "My Modules" },
    { path: "#", label: "Student Reports" },
    { path: "#", label: "Profile" },
  ];

  return (
    <div className="dashboard-container bg-light min-vh-100">
      <Header user={user} />
      <div className="d-flex">
        <Sidebar links={links} />
        <div className="p-4 flex-grow-1">
          <div className="card shadow-sm p-4">
            <h2 className="mb-3 text-success">Welcome, {user?.name || "Lecturer"}!</h2>
            <p className="lead">
              Manage your modules, check student reports, and keep your teaching details up to date.
            </p>

            <div className="mt-4">
              <button className="btn btn-success me-3">View Modules</button>
              <button className="btn btn-outline-secondary">Student Reports</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LecturerDashboard;
