const slugify = require("slugify");
const asyncHandler = require("express-async-handler");
const SubcategoryModel = require("../models/subcategoryModel");
const ApiError = require("../utils/ApiError.js");
const CategoryModel = require("../models/categoryModel");

// get all subcategorys
const getAllsubcategorys = asyncHandler(async (req, res, next) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  const subcategoryList = await SubcategoryModel.find({})
    .skip(skip)
    .limit(limit);

  if (!subcategoryList) {
    return next(new ApiError(`Categorys not found`, 404));
  }

  //   res.status(200).json({ message: "success", subcategoryList });
  res.status(200).send({
    message: "success",
    results: subcategoryList.length,
    totalItems: await SubcategoryModel.countDocuments(),
    subcategoryList,
    page,
    limit,
  });
});

// get Subcategory by id
const getSubCategoryById = asyncHandler(async (req, res, next) => {
  const id = req.params.id;
  const Subcategory = await SubcategoryModel.findById(id);
  if (!Subcategory) {
    return next(new ApiError(`Subcategory not found`, 404));
  }

  res.status(200).json({ message: "success", Subcategory });
});

// create Subcategory
const createSubCategory = asyncHandler(async (req, res, next) => {
  const { name, category } = req.body;

  if (category) {
    const categoryById = await CategoryModel.findById(category);
    if (!categoryById) {
      return next(new ApiError(`Category ${category} not found`, 404));
    }
  }

  const Subcategory = await SubcategoryModel.create({
    name,
    slug: slugify(name),
    category,
  });

  await Subcategory.populate("category");

  if (!Subcategory) {
    return next(new ApiError(`can't create Subcategory 🧐`, 500));
  }
  res
    .status(201)
    .send({ message: "Subcategory created successfully", Subcategory });
});

// update Subcategory

const updateSubCategory = asyncHandler(async (req, res, next) => {
  const id = req.params.id;
  const { name, category } = req.body;
  const updatedSubCategory = await SubcategoryModel.findByIdAndUpdate(
    {
      _id: id,
    },
    { name, slug: slugify(name), category },
    { new: true }
  );
  if (!updatedSubCategory) {
    return next(new ApiError(`Subcategory not found`, 404));
  }
  if (name) {
    updatedSubCategory.name = name;
    updatedSubCategory.slug = slugify(name);
  }
  if (category) {
    updatedSubCategory.category = category;
  }
  res
    .status(201)
    .send({ message: "Subcategory updated successfully", updatedSubCategory });
});

module.exports = {
  getAllsubcategorys,
  getSubCategoryById,
  createSubCategory,
  updateSubCategory,
};
