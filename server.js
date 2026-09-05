const express = require("express");
const dotenv = require("dotenv");
const morgan = require("morgan");

// load env variables
dotenv.config();

// database connection
const categoryRoute = require("./routes/categoryRoute.js");
const dbConnection = require("./config/database.js");

dbConnection();

// route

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

// global error handling
app.use((error, req, res, next) => {
  res.status(500).json({ message: error.message });
});

app.use("/", (req, res, next) => {
  const err = new Error(`Cant find : ${req.originalUrl}`);
  next(res.status(404).json({ message: err.message }));
});

const PORT = process.env.PORT;
app.listen(PORT, () => {
  console.log(`Server running successfully on PORT ${PORT}`);
});
