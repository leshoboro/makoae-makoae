import React, { useState, useEffect } from 'react';
import './ReportForm.css';

const ReportForm = ({ user }) => {
  const [formData, setFormData] = useState({
    faculty_name: 'Faculty of Information Communication Technology',
    class_name: '',
    week_of_reporting: '',
    date_of_lecture: '',
    course_name: '',
    course_code: '',
    lecturer_name: `${user.first_name} ${user.last_name}`,
    actual_students_present: '',
    total_registered_students: '',
    venue: '',
    scheduled_time: '',
    topic_taught: '',
    learning_outcomes: '',
    recommendations: ''
  });

  const [courses, setCourses] = useState([]);

  useEffect(() => {
    // Fetch lecturer's courses
    fetch('/api/lecturers/courses', {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    })
      .then(res => res.json())
      .then(data => setCourses(data))
      .catch(err => console.error('Error fetching courses:', err));
  }, []);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleCourseChange = (e) => {
    const courseId = e.target.value;
    const selectedCourse = courses.find(course => course.id == courseId);
    
    if (selectedCourse) {
      setFormData({
        ...formData,
        course_name: selectedCourse.course_name,
        course_code: selectedCourse.course_code,
        total_registered_students: selectedCourse.total_students || ''
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const response = await fetch('/api/reports', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      
      if (response.ok) {
        alert('Report submitted successfully!');
        setFormData({
          faculty_name: 'Faculty of Information Communication Technology',
          class_name: '',
          week_of_reporting: '',
          date_of_lecture: '',
          course_name: '',
          course_code: '',
          lecturer_name: `${user.first_name} ${user.last_name}`,
          actual_students_present: '',
          total_registered_students: '',
          venue: '',
          scheduled_time: '',
          topic_taught: '',
          learning_outcomes: '',
          recommendations: ''
        });
      } else {
        alert(data.message || 'Failed to submit report!');
      }
    } catch (error) {
      console.error('Report submission error:', error);
      alert('Failed to submit report!');
    }
  };

  return (
    <div className="report-form-container">
      <form className="report-form" onSubmit={handleSubmit}>
        <h2>Lecturer Reporting Form</h2>
        
        <div className="form-row">
          <div className="form-group">
            <label>Faculty Name</label>
            <input
              type="text"
              name="faculty_name"
              value={formData.faculty_name}
              onChange={handleInputChange}
              required
              readOnly
            />
          </div>

          <div className="form-group">
            <label>Class Name</label>
            <input
              type="text"
              name="class_name"
              value={formData.class_name}
              onChange={handleInputChange}
              required
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Week of Reporting</label>
            <input
              type="text"
              name="week_of_reporting"
              value={formData.week_of_reporting}
              onChange={handleInputChange}
              placeholder="e.g., Week 1, Semester 1"
              required
            />
          </div>

          <div className="form-group">
            <label>Date of Lecture</label>
            <input
              type="date"
              name="date_of_lecture"
              value={formData.date_of_lecture}
              onChange={handleInputChange}
              required
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Course</label>
            <select onChange={handleCourseChange} required>
              <option value="">Select Course</option>
              {courses.map(course => (
                <option key={course.id} value={course.id}>
                  {course.course_name} ({course.course_code})
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Course Code</label>
            <input
              type="text"
              name="course_code"
              value={formData.course_code}
              onChange={handleInputChange}
              required
              readOnly
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Lecturer's Name</label>
            <input
              type="text"
              name="lecturer_name"
              value={formData.lecturer_name}
              onChange={handleInputChange}
              required
              readOnly
            />
          </div>

          <div className="form-group">
            <label>Venue</label>
            <input
              type="text"
              name="venue"
              value={formData.venue}
              onChange={handleInputChange}
              required
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Actual Students Present</label>
            <input
              type="number"
              name="actual_students_present"
              value={formData.actual_students_present}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Total Registered Students</label>
            <input
              type="number"
              name="total_registered_students"
              value={formData.total_registered_students}
              onChange={handleInputChange}
              required
              readOnly
            />
          </div>
        </div>

        <div className="form-group">
          <label>Scheduled Lecture Time</label>
          <input
            type="time"
            name="scheduled_time"
            value={formData.scheduled_time}
            onChange={handleInputChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Topic Taught</label>
          <textarea
            name="topic_taught"
            value={formData.topic_taught}
            onChange={handleInputChange}
            rows="3"
            required
          />
        </div>

        <div className="form-group">
          <label>Learning Outcomes</label>
          <textarea
            name="learning_outcomes"
            value={formData.learning_outcomes}
            onChange={handleInputChange}
            rows="3"
            required
          />
        </div>

        <div className="form-group">
          <label>Lecturer's Recommendations</label>
          <textarea
            name="recommendations"
            value={formData.recommendations}
            onChange={handleInputChange}
            rows="3"
          />
        </div>

        <button type="submit" className="submit-btn">Submit Report</button>
      </form>
    </div>
  );
};

export default ReportForm;