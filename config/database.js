const mongoose = require("mongoose");

const dbConnection = () => {
  // DB connection
  mongoose
    // @ts-ignore
    .connect(process.env.DB_CONNECTION_STRING)
    .then((conn) => {
      console.log(`Database connected : ${conn.connection.host}`);
    })
    // .catch((err) => {
    //   console.error(`Error DB: ${err}`);
    //   process.exit(1);
    // });
};

module.exports = dbConnection;
