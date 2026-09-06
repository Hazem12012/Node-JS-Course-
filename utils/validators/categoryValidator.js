const validationMiddleware = require("../../middleware/validationMiddleware");
const { param, body } = require("express-validator");

const getCategoryByIdValidator = [
  param("id").isMongoId().withMessage("Invalid category ID"),
  validationMiddleware,
];

const createCategoryValidator = [
  body("name").notEmpty().withMessage("Category name is required"),
  validationMiddleware,
];

const updateCategoryValidator = [
  param("id").isMongoId().withMessage("Invalid category ID"),
  body("name").notEmpty().withMessage("name is required"),
  body("slug"),
  validationMiddleware,
];

const deleteCategoryValidator = getCategoryByIdValidator;

module.exports = {
  getCategoryByIdValidator,
  deleteCategoryValidator,
  updateCategoryValidator,
  createCategoryValidator,
};
