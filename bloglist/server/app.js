const express = require("express");
const mongoose = require("mongoose");
const morgan = require("morgan");
const blogRouter = require("./controller/blogs");
const logger = require("./utility/logger");
const config = require("./utility/config");
const middleware = require("./utility/middleware");
const app = express();
morgan.token("body", (req) => JSON.stringify(req.body));
const userRouter = require("./controller/users");
const loginRouter = require("./controller/login");
const path = require("path");

mongoose
  .connect(config.MONGODB_URI, { family: 4 })
  .then(() => {
    logger.info("connected to db");
    console.log("NODE_ENV:", process.env.NODE_ENV);
    console.log("Database host:", mongoose.connection.host);
    console.log("Database name:", mongoose.connection.name);
  })
  .catch((error) => {
    logger.error("error connecting to MongoDB:", error);
  });

app.use(express.json());
app.use(express.urlencoded());
app.use(
  morgan(":method :url :status :res[content-length] - :response-time ms :body"),
);

app.use("/api/blogs", middleware.tokenExtractor, blogRouter);
app.use("/api/users", userRouter);
app.use("/api/login", loginRouter);
if (process.env.NODE_ENV === "test") {
  const testingRouter = require("./controller/testing");
  app.use("/api/testing", testingRouter);
}
if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "../client/dist")));
  app.get("/*splat", (req, res) => {
    res.sendFile(path.join(__dirname, "../client/dist/index.html"));
  });
}

app.use(middleware.unknownEndpoint);
app.use(middleware.errorHandler);

module.exports = app;
