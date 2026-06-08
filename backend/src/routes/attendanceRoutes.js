const express = require('express');
const router = express.Router();
const multer = require('multer');
const {
    processAttendance,
    getAttendance
} = require('../controllers/attendanceController');
const { protect, authorize } = require('../middleware/authMiddleware');

const upload = multer({ dest: 'uploads/temp/' });

router.route('/')
    .get(protect, authorize('admin', 'teacher'), getAttendance);

router.post('/process', protect, authorize('admin', 'teacher'), upload.single('frame'), processAttendance);

module.exports = router;
