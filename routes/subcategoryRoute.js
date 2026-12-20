const express = require("express");
const {
  getAllsubcategorys,
  getSubCategoryById,
  createSubCategory,
  updateSubCategory,
  // deleteSubCategory,
} = require("../services/subCategoryService");

const router = express.Router();

router.get("/subcategories", getAllsubcategorys);
router.get("/subcategory/:id", getSubCategoryById);
router.post("/subcategory/create", createSubCategory);
router.put("/subcategory/update/:id", updateSubCategory);
// router.delete("/subcategory/delete/:id", deleteSubCategory);

module.exports = router;
