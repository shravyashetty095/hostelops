const express = require("express");
const db = require("../db");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// Submit Complaint (Only logged-in users)
router.post("/", authMiddleware, async (req, res) => {
  try {
    const { category, description, priority } = req.body;

    await db.execute(
      "INSERT INTO complaints (user_id, category, description, priority) VALUES (?, ?, ?, ?)",
      [req.user.id, category, description, priority]
    );

    res.send("Complaint submitted successfully!");

  } catch (error) {
    res.send(error.message);
  }
});

// View My Complaints
router.get("/my", authMiddleware, async (req, res) => {
  try {
    const [complaints] = await db.execute(
      "SELECT * FROM complaints WHERE user_id = ?",
      [req.user.id]
    );

    res.json(complaints);

  } catch (error) {
    res.send(error.message);
  }
});

module.exports = router;

// Admin: View All Complaints
router.get("/all", authMiddleware, async (req, res) => {
  try {
    // Check if user is admin
    if (req.user.role !== "admin") {
      return res.send("Access denied! Admin only.");
    }

    const [complaints] = await db.execute(
      `
SELECT complaints.*, users.name, users.room_number
FROM complaints
JOIN users ON complaints.user_id = users.id
`
    );

    res.json(complaints);

  } catch (error) {
    res.send(error.message);
  }
});

// Admin: Update Complaint Status
router.put("/:id", authMiddleware, async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.send("Access denied! Admin only.");
    }

    const complaintId = req.params.id;
    const { status } = req.body;

    await db.execute(
      "UPDATE complaints SET status = ? WHERE id = ?",
      [status, complaintId]
    );

    res.send("Complaint status updated successfully!");

  } catch (error) {
    res.send(error.message);
  }
});