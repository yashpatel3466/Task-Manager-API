const validateTask = (req, res, next) => {

    const { title, status, priority, dueDate } = req.body;

    if (typeof title !== "string" || !title.trim()) {
        return res.status(400).json({
            success: false,
            message: "Valid title is required"
        });
    }

    if (
        status !== undefined &&
        !["Pending", "In Progress", "Completed"].includes(status)
    ) {
        return res.status(400).json({
            success: false,
            message: "Invalid status"
        });
    }

    if (
        priority !== undefined &&
        !["Low", "Medium", "High"].includes(priority)
    ) {
        return res.status(400).json({
            success: false,
            message: "Invalid priority"
        });
    }

    if (
        dueDate !== undefined &&
        (typeof dueDate !== "string" ||
        isNaN(Date.parse(dueDate)))
    ) {
        return res.status(400).json({
            success: false,
            message: "Invalid due date"
        });
    }

    next();
};

module.exports = validateTask;