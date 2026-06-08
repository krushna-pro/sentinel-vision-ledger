const mongoose = require('mongoose');

const behaviorSchema = new mongoose.Schema({
    student: {
        type: mongoose.Schema.ObjectId,
        ref: 'Student',
        required: true
    },
    timestamp: {
        type: Date,
        default: Date.now
    },
    type: {
        type: String,
        enum: ['sleeping', 'mobile_usage', 'distracted', 'normal'],
        required: true
    },
    confidence: {
        type: Number,
        required: true
    },
    frameUrl: {
        type: String // URL to the image frame where behavior was detected
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Behavior', behaviorSchema);
