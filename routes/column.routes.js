const express = require("express");
const authMiddleware = require("../middleware/auth.middleware");
const boardModel = require("../models/board.model");
const columnModel = require("../models/column.model");
const ColumnRouter = express.Router();

ColumnRouter.post(
  "/",
  authMiddleware(["admin", "member"]),
  async (req, res) => {
    try {
      const { boardId, title } = req.body;
      const board = await boardModel.findById(boardId);

      if (!board) return res.status(404).json({ message: "Board not found" });

      const column = await columnModel.create({ title, boardId });
      board.columns.push(column._id);
      await board.save();

      res.status(201).json(column);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }
);

module.exports = ColumnRouter;
