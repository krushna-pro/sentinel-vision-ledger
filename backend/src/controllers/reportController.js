const Attendance = require('../models/Attendance');
const Student = require('../models/Student');
const { Parser } = require('json2csv');
const PDFDocument = require('pdfkit');

// @desc    Generate CSV report of attendance
// @route   GET /api/reports/csv
// @access  Private/Admin
const generateCSV = async (req, res) => {
    try {
        const attendance = await Attendance.find().populate({
            path: 'student',
            populate: { path: 'user', select: 'name email' }
        });

        const data = attendance.map(item => ({
            Student: item.student.user.name,
            Email: item.student.user.email,
            Date: item.date,
            Status: item.status,
            Method: item.verificationMethod,
            BlockchainHash: item.blockchainHash || 'N/A'
        }));

        const json2csvParser = new Parser();
        const csv = json2csvParser.parse(data);

        res.header('Content-Type', 'text/csv');
        res.attachment('attendance_report.csv');
        return res.send(csv);
    } catch (error) {
        res.status(500);
        throw new Error('CSV Generation failed');
    }
};

// @desc    Generate PDF report
// @route   GET /api/reports/pdf
// @access  Private/Admin
const generatePDF = async (req, res) => {
    const doc = new PDFDocument();
    
    res.header('Content-Type', 'application/pdf');
    res.attachment('attendance_report.pdf');
    doc.pipe(res);

    doc.fontSize(25).text('Attendance Report', { align: 'center' });
    doc.moveDown();

    const attendance = await Attendance.find().populate({
        path: 'student',
        populate: { path: 'user', select: 'name' }
    });

    attendance.forEach(item => {
        doc.fontSize(12).text(
            `${item.date.toDateString()} - ${item.student.user.name}: ${item.status}`
        );
    });

    doc.end();
};

module.exports = {
    generateCSV,
    generatePDF
};
