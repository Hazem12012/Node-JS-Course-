const express = require("express");
const {
  getCategorys,
  createCategory,
} = require("../services/categoryCservice");

const router = express.Router();

// Routs
router.post("/category/create", (req, res) => createCategory(req, res));

router.get("/categorys", (req, res) => getCategorys(req, res));

module.exports = router;
