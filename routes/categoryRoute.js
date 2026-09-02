const express = require("express");
const getCategorys = require("../services/categoryCservice.js").getCategorys;
const createCategory =
  require("../services/categoryCservice.js").createCategory;

const router = express.Router();

// Routs
router.post("/category/create", (req, res) => createCategory(req, res));

router.get("/categorys", (req, res) => getCategorys(req, res));

module.exports = router;
