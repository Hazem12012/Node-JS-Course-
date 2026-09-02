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
router.get("/categorys", (req, res) => getCategorys(req, res));
router.get("/category/:id", (req, res) => getCategorysById(req, res));
router.post("/category/create", (req, res) => createCategory(req, res));
router.put("/category/update/:id", (req, res) => updateCategory(req, res));
router.delete("/category/delete/:id", (req, res) => deleteCategory(req, res));


module.exports = router;
