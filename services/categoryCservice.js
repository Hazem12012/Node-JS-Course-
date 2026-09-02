const CategoryModel = require("../models/categoryModel.js");

// get list of categorys
const getCategorys = (req, res) => {
  CategoryModel.find()
    .then((doc) => {
      res.json(doc);
    })
    .catch((err) => {
      res.status(500).json({ error: err.message });
    });
};

// create category
const createCategory = (req, res) => {
  const name = req.body.name;
  const NewCategory = new CategoryModel({
    name: name,  // or  name  if  use same name
  });
  NewCategory.save()
    .then((doc) => {
      res.json(doc);
    })
    .catch((err) => {
      res.status(500).json({ error: err.message });
    });
};

module.exports = { createCategory, getCategorys };
