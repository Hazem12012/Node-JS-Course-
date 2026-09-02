const CategoryModel = require("../models/categoryModel.js");
const slugify = require("slugify");
const asyncHandler = require("express-async-handler");

// get list of categorys
const getCategorys = async (req, res) => {
  const categorysList = await CategoryModel.find({});
  res.status(200).send({ message: "success", categorysList });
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
