// =============================================
// routes/grievances.js - Grievance CRUD Routes
// All routes are protected by JWT middleware
// =============================================

const express = require("express");
const router = express.Router();
const Grievance = require("../models/Grievance");
const { protect } = require("../middleware/authMiddleware");

// Apply JWT protection to ALL grievance routes
router.use(protect);

// ── GET /api/grievances/search?title=xyz ─────
// IMPORTANT: This MUST be defined BEFORE /:id routes
// to prevent "search" being treated as an :id param
router.get("/search", async (req, res) => {
  const { title } = req.query;

  try {
    if (!title) {
      return res.status(400).json({ message: "Please provide a title query parameter" });
    }

    // Case-insensitive search using regex
    const grievances = await Grievance.find({
      user: req.user._id,
      title: { $regex: title, $options: "i" },
    }).populate("user", "name email");

    res.json(grievances);
  } catch (error) {
    console.error("Search error:", error.message);
    res.status(500).json({ message: "Server error during search" });
  }
});

// ── POST /api/grievances ─────────────────────
// Submit a new grievance
router.post("/", async (req, res) => {
  const { title, description, category, status } = req.body;

  try {
    // Validate required fields
    if (!title || !description || !category) {
      return res.status(400).json({ message: "Title, description, and category are required" });
    }

    const grievance = await Grievance.create({
      title,
      description,
      category,
      status: status || "Pending",
      user: req.user._id,   // Link grievance to logged-in student
    });

    res.status(201).json({ grievance, message: "Grievance submitted successfully!" });
  } catch (error) {
    console.error("Create grievance error:", error.message);
    res.status(500).json({ message: "Server error while submitting grievance" });
  }
});

// ── GET /api/grievances ──────────────────────
// Get ALL grievances for the logged-in user
router.get("/", async (req, res) => {
  try {
    const grievances = await Grievance.find({ user: req.user._id })
      .populate("user", "name email") // Populate student details
      .sort({ createdAt: -1 });       // Newest first

    res.json(grievances);
  } catch (error) {
    console.error("Get all grievances error:", error.message);
    res.status(500).json({ message: "Server error while fetching grievances" });
  }
});

// ── GET /api/grievances/:id ──────────────────
// Get a single grievance by its MongoDB ID
router.get("/:id", async (req, res) => {
  try {
    const grievance = await Grievance.findById(req.params.id).populate("user", "name email");

    if (!grievance) {
      return res.status(404).json({ message: "Grievance not found" });
    }

    // Security check: only the owner can view their grievance
    if (grievance.user._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized to view this grievance" });
    }

    res.json(grievance);
  } catch (error) {
    console.error("Get grievance by ID error:", error.message);
    res.status(500).json({ message: "Server error while fetching grievance" });
  }
});

// ── PUT /api/grievances/:id ──────────────────
// Update an existing grievance
router.put("/:id", async (req, res) => {
  const { title, description, category, status } = req.body;

  try {
    const grievance = await Grievance.findById(req.params.id);

    if (!grievance) {
      return res.status(404).json({ message: "Grievance not found" });
    }

    // Security check: only the owner can update
    if (grievance.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized to update this grievance" });
    }

    // Update only the fields that were provided
    if (title) grievance.title = title;
    if (description) grievance.description = description;
    if (category) grievance.category = category;
    if (status) grievance.status = status;

    const updatedGrievance = await grievance.save();
    res.json({ grievance: updatedGrievance, message: "Grievance updated successfully!" });
  } catch (error) {
    console.error("Update grievance error:", error.message);
    res.status(500).json({ message: "Server error while updating grievance" });
  }
});

// ── DELETE /api/grievances/:id ───────────────
// Delete a grievance
router.delete("/:id", async (req, res) => {
  try {
    const grievance = await Grievance.findById(req.params.id);

    if (!grievance) {
      return res.status(404).json({ message: "Grievance not found" });
    }

    // Security check: only the owner can delete
    if (grievance.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized to delete this grievance" });
    }

    await grievance.deleteOne();
    res.json({ message: "Grievance deleted successfully!" });
  } catch (error) {
    console.error("Delete grievance error:", error.message);
    res.status(500).json({ message: "Server error while deleting grievance" });
  }
});

module.exports = router;
