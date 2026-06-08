const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.ObjectId,
        ref: 'User',
        required: true
    },
    studentId: {
        type: String,
        required: true,
        unique: true
    },
    faceImage: {
        type: String, // URL/Path to the stored image
        required: true
    },
    faceEncoding: {
        type: Array, // AI generated vector for recognition
        default: []
    },
    class: {
        type: String,
        required: true
    },
    attendanceHistory: [{
        type: mongoose.Schema.ObjectId,
        ref: 'Attendance'
    }],
    behaviorLogs: [{
        type: mongoose.Schema.ObjectId,
        ref: 'Behavior'
    }]
}, {
    timestamps: true
});

module.exports = mongoose.model('Student', studentSchema);
