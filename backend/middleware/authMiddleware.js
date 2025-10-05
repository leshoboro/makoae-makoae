const jwt = require("jsonwebtoken");
const pool = require("../config/database");

const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
    try {
      token = req.headers.authorization.split(" ")[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET || "luct-system-secret-2024");

      const userResult = await pool.query(
        `SELECT u.id, u.username, u.email, u.role, u.faculty,
                s.id as student_id, 
                l.id as lecturer_id
         FROM users u
         LEFT JOIN students s ON u.id = s.user_id AND u.role = 'student'
         LEFT JOIN lecturers l ON u.id = l.user_id AND u.role = 'lecturer'
         WHERE u.id = $1`,
        [decoded.userId]
      );

      if (userResult.rows.length === 0) {
        return res.status(401).json({ 
          success: false, 
          message: "Not authorized, user not found" 
        });
      }

      req.user = {
        userId: userResult.rows[0].id,
        username: userResult.rows[0].username,
        email: userResult.rows[0].email,
        role: userResult.rows[0].role,
        faculty: userResult.rows[0].faculty,
        student_id: userResult.rows[0].student_id,
        lecturer_id: userResult.rows[0].lecturer_id
      };

      next();
    } catch (error) {
      console.error("Token verification error:", error);
      return res.status(401).json({ 
        success: false, 
        message: "Not authorized, token failed" 
      });
    }
  } else {
    return res.status(401).json({ 
      success: false, 
      message: "Not authorized, no token" 
    });
  }
};

const authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: `User role ${req.user.role} is not authorized to access this route`
      });
    }
    next();
  };
};

module.exports = { protect, authorize };