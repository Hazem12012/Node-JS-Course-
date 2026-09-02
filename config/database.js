const mongoose = require("mongoose");

const dbConnection = () => {
  // DB connection
  mongoose
    // @ts-ignore
    .connect(process.env.DB_CONNECTION_STRING)
    .then((conn) => {
      console.error(`Database connected : ${conn.connection.host}`);
    })
    .catch((err) => {
      console.log(`Error: ${err}`);
      process.exit(1);
    });
};

module.exports = dbConnection;
