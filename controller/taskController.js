import Task from '../models/taskModel.js';
import { ApiError } from '../util/ApiError.js';
import { asyncHandler } from '../util/asyncHandler.js';


export const createTask = asyncHandler(async (req, res, next) => {
    const { title, description, assignedTo, priority, dueDate } = req.body;

    const task = await Task.create({
        title,
        description,
        assignedTo,
        priority,
        dueDate,
        history: [{
            action: 'Task Created',
            changedBy: req.user._id,
            details: 'Initial task creation'
        }]
    });

    res.status(201).json({
        success: true,
        data: task
    });
});

export const getAllTasks = asyncHandler(async (req, res, next) => {
    const { status, priority, assignedTo } = req.query;
    let query = {};
    if (req.user.role === 'User') {
        query.assignedTo = req.user._id;
    }

    if (status) query.status = status;
    if (priority) query.priority = priority;
    if (assignedTo) query.assignedTo = assignedTo;

    const tasks = await Task.find(query).populate('assignedTo', 'name email');

    res.status(200).json({
        success: true,
        count: tasks.length,
        data: tasks
    });
});

export const getTask = asyncHandler(async (req, res, next) => {
    const task = await Task.findById(req.params.id).populate('assignedTo', 'name email');

    if (!task) {
        return next(new ApiError(404, 'Task not found'));
    }
    if (req.user.role === 'User' && task.assignedTo._id.toString() !== req.user._id.toString()) {
        return next(new ApiError(403, 'Not authorized to view this task'));
    }

    res.status(200).json({
        success: true,
        data: task
    });
});

export const updateTask = asyncHandler(async (req, res, next) => {
    const { title, description, status, priority, dueDate, assignedTo } = req.body;
    const task = await Task.findById(req.params.id);

    if (!task) {
        return next(new ApiError(404, 'Task not found'));
    }
    if (req.user.role === 'User' && task.assignedTo.toString() !== req.user._id.toString()) {
        return next(new ApiError(403, 'Not authorized to update this task'));
    }
    if (status && status !== task.status) {
        task.history.push({
            action: 'Status Changed',
            changedBy: req.user._id,
            details: `Status changed from ${task.status} to ${status}`
        });
        task.status = status;
    }

    if (priority && priority !== task.priority) {
        task.history.push({
            action: 'Priority Changed',
            changedBy: req.user._id,
            details: `Priority changed from ${task.priority} to ${priority}`
        });
        task.priority = priority;
    }

    if (assignedTo && assignedTo !== task.assignedTo.toString()) {
        if (req.user.role === 'User') {
            return next(new ApiError(403, 'Users cannot reassign tasks'));
        }
        task.history.push({
            action: 'Assigned User Changed',
            changedBy: req.user._id,
            details: `Task reassigned`
        });
        task.assignedTo = assignedTo;
    }

    if (title) task.title = title;
    if (description) task.description = description;
    if (dueDate) task.dueDate = dueDate;

    await task.save();

    res.status(200).json({
        success: true,
        data: task
    });
});

export const deleteTask = asyncHandler(async (req, res, next) => {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) {
        return next(new ApiError(404, 'Task not found'));
    }
    res.status(200).json({
        success: true,
        message: 'Task deleted successfully'
    });
});

export const uploadAttachment = asyncHandler(async (req, res, next) => {
    const task = await Task.findById(req.params.id);
    if (!task) {
        return next(new ApiError(404, 'Task not found'));
    }

    if (!req.file) {
        return next(new ApiError(400, 'Please upload a file'));
    }

    task.attachments.push({
        name: req.file.originalname,
        url: `/uploads/${req.file.filename}`
    });

    task.history.push({
        action: 'Attachment Added',
        changedBy: req.user._id,
        details: `File ${req.file.originalname} uploaded`
    });

    await task.save();

    res.status(200).json({
        success: true,
        data: task
    });
});
