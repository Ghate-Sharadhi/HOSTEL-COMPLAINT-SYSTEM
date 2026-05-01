const express = require("express");
const router = express.Router();
const Complaint = require("../models/Complaint");
const protect = require("../middleware/authMiddleware");

// Create Complaint
router.post("/", protect, async (req, res) => {
  try {
    const { title, description } = req.body;

    const complaint = await Complaint.create({
      user: req.user.id,
      title,
      description
    });

    res.status(201).json(complaint);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get All Complaints
router.get("/", protect, async (req, res) => {
  try {
    const complaints = await Complaint.find().populate("user", "name email");
    res.json(complaints);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update Complaint Status
router.put("/:id", protect, async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.params.id);

    if (!complaint) {
      return res.status(404).json({ message: "Complaint not found" });
    }

    complaint.status = req.body.status;
    await complaint.save();

    res.json(complaint);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;