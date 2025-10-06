const express = require("express");
const connectToDB = require("./config/mongodb.config");
const UserRouter = require("./routes/user.routes");
const BoardRouter = require("./routes/board.routes");
const ColumnRouter = require("./routes/column.routes");
const app = express();
const PORT = 3000;

app.use(express.json());

connectToDB();

app.get("/test", (req, res) => {
  res.json("Request working successfully!!!");
});

app.use("/user", UserRouter);
app.use("/board", BoardRouter);
app.use("/column", ColumnRouter)

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
