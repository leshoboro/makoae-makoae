const pool = require('../config/database');

// Get all lecturers
const getLecturers = async (req, res) => {
  try {
    const lecturers = await pool.query(
      'SELECT * FROM lecturers ORDER BY created_at DESC'
    );
    res.json(lecturers.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get lecturer by ID
const getLecturerById = async (req, res) => {
  try {
    const { id } = req.params;
    const lecturer = await pool.query(
      'SELECT * FROM lecturers WHERE id = ',
      [id]
    );
    
    if (lecturer.rows.length === 0) {
      return res.status(404).json({ message: 'Lecturer not found' });
    }
    
    res.json(lecturer.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Create lecturer
const createLecturer = async (req, res) => {
  try {
    const { name, email, staff_id, department, specialization } = req.body;
    
    const newLecturer = await pool.query(
      'INSERT INTO lecturers (name, email, staff_id, department, specialization) VALUES (, , , , ) RETURNING *',
      [name, email, staff_id, department, specialization]
    );
    
    res.status(201).json({
      message: 'Lecturer created successfully',
      lecturer: newLecturer.rows[0]
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  getLecturers,
  getLecturerById,
  createLecturer
};
