const Task = require("../models/Task");
const createTask = async (req, res, next) => {
    try {

        const task = await Task.create(req.body);

        res.status(201).json({
            success: true,
            message: "Task created successfully",
            data: task
        });

    } catch (error) {
        next(error);
    }
};

const getAllTasks = async (req, res, next) => {
    try {

        const { status, priority, search, sort } = req.query;

        const filter = {};

        if (status) {
            filter.status = status;
        }

        if (priority) {
            filter.priority = priority;
        }

        if (search) {
            filter.title = {
                $regex: search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
                $options: "i"
            };
        }

        const page = Math.max(
            parseInt(req.query.page) || 1, 1
        );

        const limit = Math.min(
            Math.max(parseInt(req.query.limit) || 10, 1), 100
        );

        const skip = (page - 1) * limit;

        const tasks = await Task.find(filter)
            .sort(sort === "oldest" ? "createdAt" : "-createdAt")
            .skip(skip)
            .limit(limit);

        const total = await Task.countDocuments(filter);

        res.status(200).json({
            success: true,
            count: tasks.length,
            total: total,
            page: page,
            totalPages: Math.ceil(total / limit),
            data: tasks
        });

    } catch (error) {
        next(error);
    }
};

const getTaskById = async (req, res, next) => {
    try {

        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            data: task
        });

    } catch (error) {
        next(error);
    }
};

const updateTask = async (req, res, next) => {
    try {

        const task = await Task.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Task updated successfully",
            data: task
        });

    } catch (error) {
        next(error);
    }
};

const deleteTask = async (req, res, next) => {
    try {

        const task = await Task.findByIdAndDelete(
            req.params.id
        );

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Task deleted successfully"
        });

    } catch (error) {
        next(error);
    }
};

module.exports = {
    createTask,
    getAllTasks,
    getTaskById,
    updateTask,
    deleteTask
};

