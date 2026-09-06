const express = require("express");
const {
  getCategorys,
  createCategory,
  getCategorysById,
  updateCategory,
  deleteCategory,
} = require("../services/categoryCservice");

const router = express.Router();

// Routs
router.get("/categorys", (req, res, next) => getCategorys(req, res, next));
router.get("/category/:id", (req, res, next) => getCategorysById(req, res, next));
router.post("/category/create", (req, res, next) => createCategory(req, res, next));
router.put("/category/update/:id", (req, res, next) => updateCategory(req, res, next));
router.delete("/category/delete/:id", (req, res, next) => deleteCategory(req, res, next));


module.exports = router;
