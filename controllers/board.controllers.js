const boardModel = require("../models/board.model");
const columnModel = require("../models/column.model");

const createBoards = async (req, res) => {
  try {
    const { name } = req.body;
    if (!req.user || !req.user._id) {
      return res.status(401).json({ message: "User not authenticated" });
    }
    const board = await boardModel.create({
      name: name,
      createdBy: req.user._id,
    });
    res.status(200).json({ messge: "Board Created", board });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getBoards = async (req, res) => {
  try {
    const boards = await boardModel
      .find({ createdBy: req.user._id })
      .populate("columns")
      .populate("createdBy", "name email");
    res.json(boards);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteBoard = async (req, res) => {
  try {
    const { id } = req.params;
    const board = await boardModel.findById(id);

    if (!board) return res.status(404).json({ message: "Board not found" });
    if (board.createdBy.toString() !== req.user._id.toString())
      return res
        .status(403)
        .json({ message: "Only admin can delete this board" });

    await columnModel.deleteMany({ boardId: id }); // delete related columns
    await board.deleteOne();

    res.json({ message: "Board deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getBoards, deleteBoard, createBoards };
