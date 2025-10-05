const pool = require("../config/database");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const register = async (req, res) => {
  const { name, email, password, role, faculty, course, year, semester, modules } = req.body;

  try {
    const userExist = await pool.query("SELECT * FROM users WHERE email=$1", [email]);
    if (userExist.rows.length > 0) return res.status(400).json({ success: false, message: "Email already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);
    let newUser;

    if (role === "student") {
      newUser = await pool.query(
        `INSERT INTO users (name, email, password, role, faculty, course, year, semester)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8) RETURNING *`,
        [name, email, hashedPassword, role, faculty, course, year, semester]
      );
    } else if (role === "lecturer") {
      newUser = await pool.query(
        `INSERT INTO users (name, email, password, role, faculty, modules)
         VALUES ($1,$2,$3,$4,$5,$6) RETURNING *`,
        [name, email, hashedPassword, role, faculty, modules]
      );
    } else {
      return res.status(400).json({ success: false, message: "Invalid role" });
    }

    res.status(201).json({ success: true, user: newUser.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

const login = async (req, res) => {
  const { email, password, role } = req.body;
  try {
    const user = await pool.query("SELECT * FROM users WHERE email=$1 AND role=$2", [email, role]);
    if (user.rows.length === 0) return res.status(400).json({ success: false, message: "Invalid credentials" });

    const validPassword = await bcrypt.compare(password, user.rows[0].password);
    if (!validPassword) return res.status(400).json({ success: false, message: "Invalid credentials" });

    const token = jwt.sign({ id: user.rows[0].id, role }, process.env.JWT_SECRET, { expiresIn: "1d" });

    res.json({ success: true, user: { name: user.rows[0].name, role }, token });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

module.exports = { register, login };
