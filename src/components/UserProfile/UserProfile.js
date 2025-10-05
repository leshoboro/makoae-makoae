import React from 'react';
import './UserProfile.css';

function UserProfile() {
  return (
    <div className="container mt-4">
      <h3>User Profile</h3>
      <div className="card mt-3 p-3 shadow-sm">
        <h5>Name: Leshoboro Makoae</h5>
        <p>Email: leshoboro@luct.com</p>
        <p>Course: Diploma in IT</p>
        <p>Status: Active Student</p>
      </div>
    </div>
  );
}

export default UserProfile;
