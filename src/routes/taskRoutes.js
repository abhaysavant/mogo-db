const express = require('express');
const { addNewTask, getAllTasks, updateTaskDetails, dropTask } = require('../controllers/taskController');
const { validateTaskInput } = require('../middlewares/validateTask');

const taskRouter = express.Router();

taskRouter.post('/add', validateTaskInput, addNewTask);
taskRouter.get('/show', getAllTasks);
taskRouter.put('/update/:id', updateTaskDetails);
taskRouter.delete('/delete/:id', dropTask);

module.exports = taskRouter;
