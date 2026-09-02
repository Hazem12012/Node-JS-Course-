const CategoryModel = require("../models/categoryModel.js");
const slugify = require("slugify");
const asyncHandler = require("express-async-handler");

// get list of categorys
const getCategorys = (req, res) => {
  CategoryModel.find()
    .then((doc) => {
      res.status(200).json(doc);
    })
    .catch((err) => {
      res.status(500).json({ error: err.message });
    });
};

// create category
const createCategory = asyncHandler(async (req, res) => {
  const name = req.body.name;
  const type = req.body.type;

  // const NewCategory = new CategoryModel({
  //   name: name, // or  name  if  use same name
  //   slug: slugify(name, { lower: true }),
  // });
  // NewCategory.save()
  //   .then((doc) => {
  //     res.json(doc);
  //   })
  //   .catch((err) => {
  //     res.status(500).json({ error: err.message });
  //   });
  // ******************************************************************

  // CategoryModel.create({
  //   name,
  //   type,
  //   slug: slugify(name),
  // })
  //   .then((category) => res.status(201).json(category))
  //   .catch((err) => res.status(400).json({ error: err.message }));

  // ******************************************************************

  // try {
  //   const category = await CategoryModel.create({
  //     name,
  //     type,
  //     slug: slugify(name),
  //   });
  //   res.status(201).json(category);
  // } catch (err) {
  //   res.status(400).json({ error: err.message });
  // }

  const category = await CategoryModel.create({
    name,
    type,
    slug: slugify(name),
  });

  res.status(201).send({ message: "Category created successfully", category });
});

module.exports = { createCategory, getCategorys };
