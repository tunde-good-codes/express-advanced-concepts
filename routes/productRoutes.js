const express = require("express");
const {
  insertProductSample,
  getProductStat,
  getProductAnalysis,
} = require("../controllers/productController");

const router = express.Router();

router.post("/add", insertProductSample);
router.get("/", getProductStat);

router.get("/analysis", getProductAnalysis);

module.exports = router;
