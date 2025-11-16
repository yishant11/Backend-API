const express = require("express");
const router = express.Router();

const {
  getAllProducts,
  getAllProductsTesting,
  createProduct,
} = require("../controllers/product");

router.route("/").get(getAllProducts);
router.route("/create").post(createProduct);
router.route("/testing").get(getAllProductsTesting);

module.exports = router;
