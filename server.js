const express = require("express");
const dotenv = require("dotenv");
const morgan = require("morgan");
const ApiError = require("./utils/ApiError");

// load env variables
dotenv.config();

// database connection
const categoryRoute = require("./routes/categoryRoute.js");
const dbConnection = require("./config/database.js");

dbConnection();

// express app
const app = express();

// middelwares
app.use(express.json()); // for parsing application/json

if (process.env.NODE_ENV === "dev") {
  app.use(morgan("dev"));
  console.log(`this mode is => ${process.env.NODE_ENV} mode`);
}

// routes
app.use("/api/v1", categoryRoute);

app.use("/", (req, res, next) => {
  next(new ApiError(`Cant find : ${req.originalUrl}`, 404));
});

// global error handling
app.use((err, req, res, next) => {
  err.statusCode = err.statusCode || 500;
  err.status = err.status || "error";

  res.status(err.statusCode).json({
    status: err.status,
    error: err,
    message: err.message,
    stack: err.stack,
  });
});

const PORT = process.env.PORT;
app.listen(PORT, () => {
  console.log(`Server running successfully on PORT ${PORT}`);
});
