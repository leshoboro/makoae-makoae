const pool = require('../config/database');

// Get all faculties
const getFaculties = async (req, res) => {
  try {
    const faculties = await pool.query(
      'SELECT * FROM faculties ORDER BY name'
    );
    res.json(faculties.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Create faculty
const createFaculty = async (req, res) => {
  try {
    const { name, code, description } = req.body;
    
    const newFaculty = await pool.query(
      'INSERT INTO faculties (name, code, description) VALUES (, , ) RETURNING *',
      [name, code, description]
    );
    
    res.status(201).json({
      message: 'Faculty created successfully',
      faculty: newFaculty.rows[0]
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  getFaculties,
  createFaculty
};
