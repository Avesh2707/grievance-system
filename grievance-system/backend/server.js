// =============================================
// server.js - Main Entry Point
// =============================================

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");

// Load environment variables from .env file
dotenv.config();

const app = express();

// ── Middleware ──────────────────────────────
app.use(cors());                          // Allow cross-origin requests (React frontend)
app.use(express.json());                  // Parse incoming JSON request bodies

// ── Routes ─────────────────────────────────
const authRoutes = require("./routes/auth");
const grievanceRoutes = require("./routes/grievances");

app.use("/api", authRoutes);              // /api/register, /api/login
app.use("/api/grievances", grievanceRoutes); // /api/grievances/*

// ── Root Health Check ───────────────────────
app.get("/", (req, res) => {
  res.json({ message: "🎓 Student Grievance Management System API is running!" });
});

// ── MongoDB Connection ──────────────────────
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB connected successfully");
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err.message);
    process.exit(1);
  });
