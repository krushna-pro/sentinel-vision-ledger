const express = require('express');
const router = express.Router();
const {
    generateCSV,
    generatePDF
} = require('../controllers/reportController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.get('/csv', protect, authorize('admin', 'teacher'), generateCSV);
router.get('/pdf', protect, authorize('admin', 'teacher'), generatePDF);

module.exports = router;
