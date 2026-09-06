const express = require("express");
const { param, body } = require("express-validator");
const {
  getCategorys,
  createCategory,
  getCategorysById,
  updateCategory,
  deleteCategory,
} = require("../services/categoryCservice");

const {
  getCategoryByIdValidator,
  deleteCategoryValidator,
  updateCategoryValidator,
  createCategoryValidator,
} = require("../utils/validators/categoryValidator");

const router = express.Router();

// Routs
router.get("/categorys", getCategorys);
router.get("/category/:id", getCategoryByIdValidator, getCategorysById);
router.post("/category/create", createCategoryValidator, createCategory);
router.put("/category/update/:id", updateCategoryValidator, updateCategory);
router.delete("/category/delete/:id", deleteCategoryValidator, deleteCategory);

module.exports = router;
