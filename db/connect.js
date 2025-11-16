const mongoose = require("mongoose");

const url =
  "mongodb+srv://yishant11_db_user:0l66EumgvgYT8cnn@cluster0.3zngqz4.mongodb.net/omkarDB";

const connectDB = () => {
  return mongoose
    .connect(url)
    .then(() => {
      console.log("MONGO DB CONNECTED");
    })
    .catch((err) => {
      console.log("db connection failed", err);
    });
};
module.exports = connectDB;
