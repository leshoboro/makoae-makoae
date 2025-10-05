import React from 'react';
import { Link } from 'react-router-dom';
import './ReportList.css';

function ReportList() {
  const reports = [
    { id: 1, course: 'Web Development', lecturer: 'Mr. Mokoena', date: '2025-10-01' },
    { id: 2, course: 'Database Systems', lecturer: 'Ms. Ramathe', date: '2025-10-02' },
  ];

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3>Reports</h3>
        <Link className="btn btn-primary" to="/reports/new">Add New Report</Link>
      </div>
      <table className="table table-bordered">
        <thead className="table-light">
          <tr>
            <th>#</th>
            <th>Course</th>
            <th>Lecturer</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {reports.map((r, index) => (
            <tr key={r.id}>
              <td>{index + 1}</td>
              <td>{r.course}</td>
              <td>{r.lecturer}</td>
              <td>{r.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ReportList;
