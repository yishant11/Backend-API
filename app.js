require("dotenv").config();
const express = require("express");
const app = express();
const connectDB = require("./db/connect.js");

connectDB();

// parse JSON bodies
app.use(express.json());

const PORT = process.env.PORT || 4001;

const product_routes = require("./routes/product");

app.get("/", (req, res) => {
  res.send("HI , I am Ishant");
});

// middleware or to set router
app.use("/api/products", product_routes);

const start = async () => {
  try {
    app.listen(PORT, () => {
      console.log(`${PORT} MY SERVER IS RUNNING`);
    });
  } catch (error) {
    console.log(error);
  }
};

start();
