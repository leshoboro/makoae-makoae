const pool = require('../config/database');

// Get all reports
const getReports = async (req, res) => {
  try {
    const reports = await pool.query(
      'SELECT * FROM reports ORDER BY created_at DESC'
    );
    res.json(reports.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get report by ID
const getReportById = async (req, res) => {
  try {
    const { id } = req.params;
    const report = await pool.query(
      'SELECT * FROM reports WHERE id = ',
      [id]
    );
    
    if (report.rows.length === 0) {
      return res.status(404).json({ message: 'Report not found' });
    }
    
    res.json(report.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Create report
const createReport = async (req, res) => {
  try {
    const { title, description, type, priority, created_by } = req.body;
    
    const newReport = await pool.query(
      'INSERT INTO reports (title, description, type, priority, created_by) VALUES (, , , , ) RETURNING *',
      [title, description, type, priority, created_by]
    );
    
    res.status(201).json({
      message: 'Report created successfully',
      report: newReport.rows[0]
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Update report status
const updateReportStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, resolved_by } = req.body;
    
    const updatedReport = await pool.query(
      'UPDATE reports SET status = , resolved_by = , resolved_at = CURRENT_TIMESTAMP WHERE id =  RETURNING *',
      [status, resolved_by, id]
    );
    
    if (updatedReport.rows.length === 0) {
      return res.status(404).json({ message: 'Report not found' });
    }
    
    res.json({
      message: 'Report status updated successfully',
      report: updatedReport.rows[0]
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  getReports,
  getReportById,
  createReport,
  updateReportStatus
};
