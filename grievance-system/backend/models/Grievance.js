// =============================================
// models/Grievance.js - Grievance Schema
// =============================================

const mongoose = require("mongoose");

const grievanceSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
    },
    description: {
      type: String,
      required: [true, "Description is required"],
      trim: true,
    },
    category: {
      type: String,
      required: [true, "Category is required"],
      enum: ["Academic", "Hostel", "Transport", "Other"], // Allowed values only
    },
    date: {
      type: Date,
      default: Date.now,     // Automatically set to current date
    },
    status: {
      type: String,
      enum: ["Pending", "Resolved"],
      default: "Pending",    // New grievances start as Pending
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Student",        // Reference to the Student who submitted
      required: true,
    },
  },
  {
    timestamps: true,        // Adds createdAt & updatedAt
  }
);

module.exports = mongoose.model("Grievance", grievanceSchema);
