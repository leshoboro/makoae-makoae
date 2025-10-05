const pool = require('../config/database');

// Get all courses
const getCourses = async (req, res) => {
  try {
    const courses = await pool.query(
      'SELECT * FROM courses ORDER BY created_at DESC'
    );
    res.json(courses.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get course by ID
const getCourseById = async (req, res) => {
  try {
    const { id } = req.params;
    const course = await pool.query(
      'SELECT * FROM courses WHERE id = ',
      [id]
    );
    
    if (course.rows.length === 0) {
      return res.status(404).json({ message: 'Course not found' });
    }
    
    res.json(course.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Create course
const createCourse = async (req, res) => {
  try {
    const { code, name, description, credits, faculty_id } = req.body;
    
    const newCourse = await pool.query(
      'INSERT INTO courses (code, name, description, credits, faculty_id) VALUES (, , , , ) RETURNING *',
      [code, name, description, credits, faculty_id]
    );
    
    res.status(201).json({
      message: 'Course created successfully',
      course: newCourse.rows[0]
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Assign lecturer to course
const assignLecturerToCourse = async (req, res) => {
  try {
    const { course_id, lecturer_id } = req.body;
    
    const assignment = await pool.query(
      'INSERT INTO course_assignments (course_id, lecturer_id) VALUES (, ) RETURNING *',
      [course_id, lecturer_id]
    );
    
    res.status(201).json({
      message: 'Lecturer assigned to course successfully',
      assignment: assignment.rows[0]
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  getCourses,
  getCourseById,
  createCourse,
  assignLecturerToCourse
};
