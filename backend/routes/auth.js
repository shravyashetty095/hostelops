const express = require("express");
const bcrypt = require("bcrypt");
const db = require("../db");

const router = express.Router();

// REGISTER USER
router.post("/register", async (req, res) => {
  try {
    const { name, email, password, room_number } = req.body;

    // Check if user already exists
    const [existing] = await db.execute(
      "SELECT * FROM users WHERE email = ?",
      [email]
    );

    if (existing.length > 0) {
      return res.send("User already exists!");
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insert into database
    await db.query(
  "INSERT INTO users (name, email, password, role, room_number) VALUES (?, ?, ?, 'student', ?)",
  [name, email, hashedPassword, room_number]
);

    res.send("User registered successfully!");

  } catch (error) {
    res.send(error.message);
  }
});

module.exports = router;

const jwt = require("jsonwebtoken");

// LOGIN USER
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const [users] = await db.execute(
      "SELECT * FROM users WHERE email = ?",
      [email]
    );

    if (users.length === 0) {
      return res.send("User not found!");
    }

    const user = users[0];

    const validPassword = await bcrypt.compare(password, user.password);

    if (!validPassword) {
      res.status(400).json({ message: "Invalid password!" });
    }

    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET || "secretkey"
    );

    res.json({ message: "Login successful!", token });

  } catch (error) {
    res.send(error.message);
  }
});