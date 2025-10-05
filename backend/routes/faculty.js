const express = require('express');
const { 
  getFaculties, 
  createFaculty 
} = require('../controllers/facultyController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', authMiddleware, getFaculties);
router.post('/', authMiddleware, createFaculty);

module.exports = router;
