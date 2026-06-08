const Student = require('../models/Student');
const User = require('../models/User');
const axios = require('axios');
const FormData = require('form-data');
const fs = require('fs');

// @desc    Register a student
// @route   POST /api/students
// @access  Private/Admin
const registerStudent = async (req, res) => {
    const { name, email, password, studentId, className } = req.body;

    if (!req.file) {
        res.status(400);
        throw new Error('Please upload a face image');
    }

    const userExists = await User.findOne({ email });

    if (userExists) {
        res.status(400);
        throw new Error('User already exists');
    }

    // Create User first
    const user = await User.create({
        name,
        email,
        password,
        role: 'student'
    });

    // Create Student profile
    const student = await Student.create({
        user: user._id,
        studentId,
        class: className,
        faceImage: req.file.path
    });

    // 3. Register face in AI Service
    try {
        const formData = new FormData();
        formData.append('file', fs.createReadStream(req.file.path));
        formData.append('student_id', studentId);

        await axios.post(`${process.env.AI_SERVICE_URL}/register-face`, formData, {
            headers: formData.getHeaders()
        });
    } catch (error) {
        console.error('AI Face Registration failed:', error.message);
        // Note: In production, you might want to rollback student creation if AI registration fails
    }

    res.status(201).json(student);
};

// @desc    Get all students
// @route   GET /api/students
// @access  Private/Teacher/Admin
const getStudents = async (req, res) => {
    const students = await Student.find().populate('user', 'name email');
    res.json(students);
};

// @desc    Get student by ID
// @route   GET /api/students/:id
// @access  Private
const getStudentById = async (req, res) => {
    const student = await Student.findById(req.params.id)
        .populate('user', 'name email')
        .populate('attendanceHistory');

    if (student) {
        res.json(student);
    } else {
        res.status(404);
        throw new Error('Student not found');
    }
};

module.exports = {
    registerStudent,
    getStudents,
    getStudentById
};
