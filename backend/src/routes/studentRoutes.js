const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const {
    registerStudent,
    getStudents,
    getStudentById
} = require('../controllers/studentController');
const { protect, authorize } = require('../middleware/authMiddleware');

// Multer Config for file uploads
const storage = multer.diskStorage({
    destination(req, file, cb) {
        cb(null, 'uploads/');
    },
    filename(req, file, cb) {
        cb(
            null,
            `${file.fieldname}-${Date.now()}${path.extname(file.originalname)}`
        );
    }
});

const upload = multer({ storage });

router.route('/')
    .post(protect, authorize('admin'), upload.single('faceImage'), registerStudent)
    .get(protect, authorize('admin', 'teacher'), getStudents);

router.route('/:id')
    .get(protect, getStudentById);

module.exports = router;
