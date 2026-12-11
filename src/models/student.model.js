const mongoose = require("mongoose");

// 1. Create Schema (Blueprint)
const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  phone: {
    type: String,
    required: true
  },
  course: {
    type: String,
    required: true
  },
  age: {
    type: Number,
    required: true
  },
  status: {
    type: String,
    default: "Active"
  }
}, { timestamps: true });

// 2. Create Model
const Student = mongoose.model("Student", studentSchema);

// 3. Export
module.exports = Student;