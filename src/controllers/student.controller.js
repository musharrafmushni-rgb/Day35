const Student = require('../models/student.model');

// 1. Get All Students
const getStudents = async (req, res) => {
  try {
    const students = await Student.find();
    res.status(200).json({
      success: true,
      message: "All Students Fetched Successfully",
      data: students
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// 2. Add New Student
const addStudent = async (req, res) => {
  try {
    const newStudent = new Student(req.body);
    await newStudent.save();
    res.status(201).json({
      success: true,
      message: "Student Added Successfully",
      data: newStudent
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// 3. Export
module.exports = { getStudents, addStudent };