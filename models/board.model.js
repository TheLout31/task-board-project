const mongoose = require("mongoose");

const boardSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "users",
      required: true,
    },

    members: [{ type: mongoose.Schema.Types.ObjectId, ref: "users" }],
    columns: [{ type: mongoose.Schema.Types.ObjectId, ref: "Column" }],
  },
  { timestamps: true }
);

const boardModel = mongoose.model("Board", boardSchema);

module.exports = boardModel;
