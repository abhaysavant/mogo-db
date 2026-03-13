const TaskRecord = require('../models/Task');

const addNewTask = async (req, res) => {
    try {
        const { title, description, priority, isCompleted, completionDate, dueDate } = req.body;
        
        const generatedTask = new TaskRecord({
            title,
            description,
            priority,
            isCompleted: isCompleted || false,
            completionDate: completionDate || null,
            dueDate: dueDate || null,
        });

        const savedRecord = await generatedTask.save();

        return res.status(201).json({
            success: true,
            message: 'Task has been created successfully',
            data: savedRecord,
        });
    } catch (err) {
        return res.status(500).json({
            success: false,
            message: 'Failed to create a new task',
            error: err.message,
        });
    }
};

const getAllTasks = async (req, res) => {
    try {
        const fetchedTasks = await TaskRecord.find({}).sort({ createdAt: -1 });
        
        return res.status(200).json({
            success: true,
            message: 'Successfully retrieved tasks',
            count: fetchedTasks.length,
            data: fetchedTasks,
        });
    } catch (err) {
        return res.status(500).json({
            success: false,
            message: 'Could not retrieve task documents',
            error: err.message,
        });
    }
};

const updateTaskDetails = async (req, res) => {
    try {
        const targetId = req.params.id;
        
        const existingTask = await TaskRecord.findById(targetId);
        if (!existingTask) {
            return res.status(404).json({
                success: false,
                message: `No task found with ID: ${targetId}`,
            });
        }

        const fieldsToUpdate = ['title', 'description', 'priority', 'isCompleted', 'completionDate', 'dueDate'];
        fieldsToUpdate.forEach(field => {
            if (req.body[field] !== undefined) {
                existingTask[field] = req.body[field];
            }
        });

        const resultingTask = await existingTask.save();

        return res.status(200).json({
            success: true,
            message: 'Task details updated successfully',
            data: resultingTask,
        });

    } catch (err) {
        return res.status(500).json({
            success: false,
            message: 'An error occurred while attempting to update task context',
            error: err.message,
        });
    }
};

const dropTask = async (req, res) => {
    try {
        const targetId = req.params.id;
        const removedTask = await TaskRecord.findByIdAndDelete(targetId);

        if (!removedTask) {
            return res.status(404).json({
                success: false,
                message: `Cannot delete: no task matches ID ${targetId}`,
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Task successfully removed from the database',
            data: removedTask,
        });

    } catch (err) {
        return res.status(500).json({
            success: false,
            message: 'Failed to execute deletion for the corresponding document',
            error: err.message,
        });
    }
};

module.exports = {
    addNewTask,
    getAllTasks,
    updateTaskDetails,
    dropTask,
};
