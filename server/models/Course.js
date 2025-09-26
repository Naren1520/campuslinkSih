const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
    code: {
        type: String,
        required: true,
        unique: true
    },
    name: {
        type: String,
        required: true
    },
    description: String,
    credits: {
        type: Number,
        required: true
    },
    department: String,
    semester: Number,
    instructor: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    students: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    }],
    assignments: [{
        title: String,
        description: String,
        dueDate: Date,
        maxScore: Number
    }],
    materials: [{
        title: String,
        type: String,
        url: String,
        uploadedAt: Date
    }]
});

module.exports = mongoose.model('Course', courseSchema);