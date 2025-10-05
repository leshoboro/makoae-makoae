const express = require('express');
const { 
  getCourses, 
  getCourseById, 
  createCourse, 
  assignLecturerToCourse 
} = require('../controllers/courseController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', authMiddleware, getCourses);
router.get('/:id', authMiddleware, getCourseById);
router.post('/', authMiddleware, createCourse);
router.post('/assign', authMiddleware, assignLecturerToCourse);

module.exports = router;
