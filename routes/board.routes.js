const express = require("express");
const authMiddleware = require("../middleware/auth.middleware");

const {
  createBoards,
  getBoards,
  deleteBoard,
} = require("../controllers/board.controllers");
const BoardRouter = express.Router();
require("dotenv").config();

BoardRouter.post("/", authMiddleware("admin"), createBoards);
BoardRouter.get("/", authMiddleware("admin"), getBoards);
BoardRouter.delete("/:id", authMiddleware("admin"), deleteBoard);

module.exports = BoardRouter
