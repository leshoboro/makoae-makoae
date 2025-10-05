const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const path = require("path");
require("dotenv").config();

// Import routes
const authRoutes = require("./routes/auth");
const studentRoutes = require("./routes/students");
const lecturerRoutes = require("./routes/lecturers");
const facultyRoutes = require("./routes/faculty");
const reportRoutes = require("./routes/reports");
const courseRoutes = require("./routes/courses");

// Import middleware
const errorHandler = require("./middleware/errorMiddleware");

const app = express();

// Middleware
app.use(helmet());
app.use(cors({
  origin: ["http://localhost:3000", "http://127.0.0.1:3000"],
  credentials: true
}));
app.use(morgan("combined"));
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ extended: true, limit: "50mb" }));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/students", studentRoutes);
app.use("/api/lecturers", lecturerRoutes);
app.use("/api/faculty", facultyRoutes);
app.use("/api/reports", reportRoutes);
app.use("/api/courses", courseRoutes);

// Health check route
app.get("/api/health", (req, res) => {
  res.status(200).json({ 
    success: true,
    message: "LUCT System API is running", 
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || "development"
  });
});

// Test database connection
app.get("/api/test-db", async (req, res) => {
  try {
    const pool = require("./config/database");
    const result = await pool.query("SELECT NOW() as current_time");
    res.json({
      success: true,
      message: "Database connection successful",
      data: result.rows[0]
    });
  } catch (error) {
    console.error("Database connection error:", error);
    res.status(500).json({
      success: false,
      message: "Database connection failed",
      error: error.message
    });
  }
});

// Welcome route
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Welcome to LUCT System Backend API",
    version: "1.0.0",
    endpoints: {
      auth: "/api/auth",
      students: "/api/students",
      lecturers: "/api/lecturers",
      faculty: "/api/faculty",
      reports: "/api/reports",
      courses: "/api/courses",
      health: "/api/health"
    }
  });
});

// Error handler middleware (should be last)
app.use(errorHandler);

// Handle undefined routes
app.use("*", (req, res) => {
  res.status(404).json({ 
    success: false,
    message: "Route not found" 
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log("Server is running on port " + PORT);
  console.log("Environment: " + (process.env.NODE_ENV || "development"));
  console.log("Database: " + (process.env.DB_NAME || "luctsystem"));
  console.log("Health check: http://localhost:" + PORT + "/api/health");
  console.log("Database test: http://localhost:" + PORT + "/api/test-db");
});