const express = require("express");

const router = express.Router();

const {
    createTask,
    getAllTasks,
    getTaskById,
    updateTask,
    deleteTask
} = require("../controllers/taskController");

const validateTask = require("../middleware/validateTask");

router.route("/")
    .post(validateTask, createTask)
    .get(getAllTasks);

router.route("/:id")
    .get(getTaskById)
    .put(validateTask, updateTask)
    .delete(deleteTask);

module.exports = router;

