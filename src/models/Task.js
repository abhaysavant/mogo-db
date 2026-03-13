const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, 'Title is required for a task'],
            trim: true,
        },
        description: {
            type: String,
            required: [true, 'Description must be provided'],
            trim: true,
        },
        priority: {
            type: String,
            enum: ['low', 'medium', 'high'],
            default: 'medium',
        },
        isCompleted: {
            type: Boolean,
            default: false,
        },
        completionDate: {
            type: Date,
            default: null,
        },
        dueDate: {
            type: Date,
            default: null,
        },
    },
    {
        timestamps: true,
    }
);

const TaskRecord = mongoose.model('TaskRecord', taskSchema);

module.exports = TaskRecord;
