const Attendance = require('../models/Attendance');
const Student = require('../models/Student');
const Behavior = require('../models/Behavior');
const axios = require('axios');
const FormData = require('form-data');
const fs = require('fs');

// @desc    Process CCTV frame for attendance and behavior
// @route   POST /api/attendance/process
// @access  Private/Teacher/Admin
const processAttendance = async (req, res) => {
    if (!req.file) {
        res.status(400);
        throw new Error('Please upload a frame');
    }

    try {
        // 1. Send frame to AI Service
        const formData = new FormData();
        formData.append('file', fs.createReadStream(req.file.path));

        const aiResponse = await axios.post(`${process.env.AI_SERVICE_URL}/process-frame`, formData, {
            headers: formData.getHeaders()
        });

        const { recognized_students, behaviors } = aiResponse.data;
        const results = [];

        // 2. Mark Attendance for recognized students
        for (const studentId of recognized_students) {
            const student = await Student.findOne({ studentId }).populate('user');
            if (student) {
                // Check if already marked today to avoid duplicates
                const startOfDay = new Date();
                startOfDay.setHours(0, 0, 0, 0);
                
                const existingAttendance = await Attendance.findOne({
                    student: student._id,
                    date: { $gte: startOfDay }
                });

                if (!existingAttendance) {
                    const attendance = await Attendance.create({
                        student: student._id,
                        status: 'present',
                        verificationMethod: 'ai'
                    });
                    results.push({ studentId, type: 'attendance', status: 'marked' });
                }
            }
        }

        // 3. Log Behaviors
        for (const behaviorData of behaviors) {
            // In a real classroom, we'd map behavior to the closest recognized student
            // For now, if we have only one student recognized, we attribute it to them
            if (recognized_students.length === 1) {
                const student = await Student.findOne({ studentId: recognized_students[0] });
                if (student) {
                    await Behavior.create({
                        student: student._id,
                        type: behaviorData.type,
                        confidence: behaviorData.confidence,
                        frameUrl: req.file.path
                    });
                }
            }
        }

        res.json({
            message: 'Frame processed successfully',
            results: aiResponse.data
        });

    } catch (error) {
        console.error(error);
        res.status(500);
        throw new Error('AI Service communication failed');
    }
};

// @desc    Get attendance logs
// @route   GET /api/attendance
// @access  Private/Teacher/Admin
const getAttendance = async (req, res) => {
    const attendance = await Attendance.find().populate({
        path: 'student',
        populate: { path: 'user', select: 'name' }
    });
    res.json(attendance);
};

module.exports = {
    processAttendance,
    getAttendance
};
