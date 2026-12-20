const slugify = require("slugify");
const asyncHandler = require("express-async-handler");
const CategoryModel = require("../models/categoryModel.js");
const ApiError = require("../utils/ApiError.js");

// get list of categorys
const getCategorys = asyncHandler(async (req, res, next) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const skip = (page - 1) * limit;
  const categorysList = await CategoryModel.find({}).skip(skip).limit(limit);

  if (!categorysList) {
    return next(new ApiError(`Categorys not found`, 404));
  }
  res.status(200).send({
    message: "success",
    results: categorysList.length,
    totalItems: await CategoryModel.countDocuments(),
    categorysList,
    page,
    limit,
  });
});

// get list of categorys by id
const getCategorysById = asyncHandler(async (req, res, next) => {
  const id = req.params.id;
  const category = await CategoryModel.findById(id);
  // Handle case where the ID does not exist
  if (!category) {
    return next(new ApiError(`Category not found by id :${id}`, 404));
  }

  res.status(200).send({
    message: "success",
    category,
  });
});

// create category
const createCategory = asyncHandler(async (req, res, next) => {
  const name = req.body.name;
  const type = req.body.type;

  const category = await CategoryModel.create({
    name,
    type,
    slug: slugify(name),
  });

  if (!category) {
    return next(new ApiError(`can't create category 🧐`, 500));
  }

  res.status(201).send({ message: "Category created successfully", category });
});

// Update category
const updateCategory = asyncHandler(async (req, res, next) => {
  const name = req.body.name;
  const type = req.body.type;

  const category = await CategoryModel.findByIdAndUpdate(
    { _id: req.params.id },
    {
      name,
      type,
    },
    { new: true }
  );

  // Handle case where the ID does not exist
  if (!category) {
    return next(
      new ApiError(`Category not found by id :${req.params.id}`, 404)
    );
  }

  res.status(201).send({ message: "Category updated successfully", category });
});

// Delete Category
const deleteCategory = asyncHandler(async (req, res, next) => {
  const category = await CategoryModel.findByIdAndDelete(req.params.id);
  // Handle case where the ID does not exist
  if (!category) {
    return next(
      new ApiError(`Category not found by id :${req.params.id}`, 404)
    );
  }
  res.status(200).send({ message: "Category deleted successfully", category });
});

module.exports = {
  createCategory,
  getCategorys,
  getCategorysById,
  updateCategory,
  deleteCategory,
};
