const pool = require('../config/database');

// Get all students
const getStudents = async (req, res) => {
  try {
    const students = await pool.query(
      'SELECT * FROM students ORDER BY created_at DESC'
    );
    res.json(students.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get student by ID
const getStudentById = async (req, res) => {
  try {
    const { id } = req.params;
    const student = await pool.query(
      'SELECT * FROM students WHERE id = ',
      [id]
    );
    
    if (student.rows.length === 0) {
      return res.status(404).json({ message: 'Student not found' });
    }
    
    res.json(student.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Create student
const createStudent = async (req, res) => {
  try {
    const { name, email, student_id, faculty, course } = req.body;
    
    const newStudent = await pool.query(
      'INSERT INTO students (name, email, student_id, faculty, course) VALUES (, , , , ) RETURNING *',
      [name, email, student_id, faculty, course]
    );
    
    res.status(201).json({
      message: 'Student created successfully',
      student: newStudent.rows[0]
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Update student
const updateStudent = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, student_id, faculty, course } = req.body;
    
    const updatedStudent = await pool.query(
      'UPDATE students SET name = , email = , student_id = , faculty = , course = , updated_at = CURRENT_TIMESTAMP WHERE id =  RETURNING *',
      [name, email, student_id, faculty, course, id]
    );
    
    if (updatedStudent.rows.length === 0) {
      return res.status(404).json({ message: 'Student not found' });
    }
    
    res.json({
      message: 'Student updated successfully',
      student: updatedStudent.rows[0]
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Delete student
const deleteStudent = async (req, res) => {
  try {
    const { id } = req.params;
    
    const deletedStudent = await pool.query(
      'DELETE FROM students WHERE id =  RETURNING *',
      [id]
    );
    
    if (deletedStudent.rows.length === 0) {
      return res.status(404).json({ message: 'Student not found' });
    }
    
    res.json({ message: 'Student deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  getStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent
};
