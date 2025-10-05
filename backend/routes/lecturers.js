const express = require('express');
const { 
  getLecturers, 
  getLecturerById, 
  createLecturer 
} = require('../controllers/lecturerController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', authMiddleware, getLecturers);
router.get('/:id', authMiddleware, getLecturerById);
router.post('/', authMiddleware, createLecturer);

module.exports = router;
