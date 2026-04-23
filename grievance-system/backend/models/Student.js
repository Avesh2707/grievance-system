// =============================================
// models/Student.js - Student (User) Schema
// =============================================

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,           // No duplicate emails allowed
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: [6, "Password must be at least 6 characters"],
    },
  },
  {
    timestamps: true,         // Adds createdAt and updatedAt fields automatically
  }
);

// ── Pre-save Hook: Hash password before saving ──
// This runs automatically before every .save() call
studentSchema.pre("save", async function (next) {
  // Only hash if the password was actually modified (avoids re-hashing on update)
  if (!this.isModified("password")) return next();

  const salt = await bcrypt.genSalt(10); // Generate salt with 10 rounds
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// ── Instance Method: Compare entered password with hashed ──
studentSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model("Student", studentSchema);
