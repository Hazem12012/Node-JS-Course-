const CategoryModel = require("../models/categoryModel.js");
const slugify = require("slugify");
const asyncHandler = require("express-async-handler");

// get list of categorys
const getCategorys = async (req, res) => {
  const page = req.query.page;
  const limit = req.query.limit;
  const skip = (page - 1) * limit;
  const categorysList = await CategoryModel.find({}).skip(skip).limit(limit);
  res.status(200).send({
    message: "success",
    results: categorysList.length,
    totalItems: await CategoryModel.countDocuments(),
    page,
    limit,
    categorysList,
  });
};

// create category
const createCategory = asyncHandler(async (req, res) => {
  const name = req.body.name;
  const type = req.body.type;

  const category = await CategoryModel.create({
    name,
    type,
    slug: slugify(name),
  });

  res.status(201).send({ message: "Category created successfully", category });
});

module.exports = { createCategory, getCategorys };
