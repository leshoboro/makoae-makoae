const express = require('express');
const { 
  getReports, 
  getReportById, 
  createReport, 
  updateReportStatus 
} = require('../controllers/reportController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', authMiddleware, getReports);
router.get('/:id', authMiddleware, getReportById);
router.post('/', authMiddleware, createReport);
router.put('/:id/status', authMiddleware, updateReportStatus);

module.exports = router;
