const mongoose = require('mongoose');

const attendanceSchema = new mongoose.Schema({
    student: {
        type: mongoose.Schema.ObjectId,
        ref: 'Student',
        required: true
    },
    date: {
        type: Date,
        default: Date.now
    },
    status: {
        type: String,
        enum: ['present', 'absent', 'late'],
        required: true
    },
    verificationMethod: {
        type: String,
        enum: ['ai', 'manual'],
        default: 'ai'
    },
    blockchainHash: {
        type: String // Hash of the record stored on blockchain
    },
    isVerifiedOnBlockchain: {
        type: Boolean,
        default: false
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Attendance', attendanceSchema);
