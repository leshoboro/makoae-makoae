import React from 'react';
import './CourseList.css';

function CourseList() {
  const courses = [
    { name: 'Diploma in IT', modules: ['Programming 1', 'Web Design', 'Networking'] },
    { name: 'BSc Business IT', modules: ['Database Systems', 'Systems Analysis', 'AI Fundamentals'] },
  ];

  return (
    <div className="container mt-4">
      <h3>Courses & Modules</h3>
      {courses.map((course, i) => (
        <div key={i} className="card mt-3 shadow-sm">
          <div className="card-body">
            <h5>{course.name}</h5>
            <ul>
              {course.modules.map((m, j) => <li key={j}>{m}</li>)}
            </ul>
          </div>
        </div>
      ))}
    </div>
  );
}

export default CourseList;
