const User = require('../models/User');

// @desc    Register a teacher
// @route   POST /api/teachers
// @access  Private/Admin
const registerTeacher = async (req, res) => {
    const { name, email, password } = req.body;

    const userExists = await User.findOne({ email });

    if (userExists) {
        res.status(400);
        throw new Error('User already exists');
    }

    const user = await User.create({
        name,
        email,
        password,
        role: 'teacher'
    });

    res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
    });
};

// @desc    Get all teachers
// @route   GET /api/teachers
// @access  Private/Admin
const getTeachers = async (req, res) => {
    const teachers = await User.find({ role: 'teacher' });
    res.json(teachers);
};

module.exports = {
    registerTeacher,
    getTeachers
};
