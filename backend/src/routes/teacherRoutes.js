const express = require('express');
const router = express.Router();
const {
    registerTeacher,
    getTeachers
} = require('../controllers/teacherController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.route('/')
    .post(protect, authorize('admin'), registerTeacher)
    .get(protect, authorize('admin'), getTeachers);

module.exports = router;
