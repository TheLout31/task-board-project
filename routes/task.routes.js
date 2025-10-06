const authMiddleware = require("../middleware/auth.middleware");
const boardModel = require("../models/board.model");
const columnModel = require("../models/column.model");
const taskModel = require("../models/task.model");

const express = require("express");

const TaskRouter = express.Router();

TaskRouter.post("/", authMiddleware(["member", "admin"]), async (req, res) => {
  try {
    const { title, description, assignedTo, dueDate, boardId, columnId } =
      req.body;

    // Validate Board & Membership
    const board = await boardModel.findById(boardId);
    if (!board) return res.status(404).json({ message: "Board not found" });

    // const isMember = board.members.some(
    //   (member) => member.toString() === assignedTo
    // );
    // if (!isMember)
    //   return res
    //     .status(400)
    //     .json({ message: "Assigned user is not a board member" });

    // Validate Column
    const column = await columnModel.findById(columnId);
    if (!column) return res.status(404).json({ message: "Column not found" });

    // Create Task
    const task = await taskModel.create({
      title,
      description,
      assignedTo,
      dueDate,
      boardId,
      columnId,
    });

    // Add task to column
    column.tasks.push(task._id);
    await column.save();

    res.status(201).json(task);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

TaskRouter.get(
  "/:columnId",
  authMiddleware(["member", "admin"]),
  async (req, res) => {
    try {
      const { columnId } = req.params;
      const tasks = await taskModel
        .find({ columnId })
        .populate("assignedTo", "name email")
        .sort({ createdAt: -1 });
      res.json(tasks);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }
);

module.exports = TaskRouter;
