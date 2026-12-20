const mongoose = require("mongoose");

// Create schema
const categorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "name category is required"],
      unique: [true, "name category is already exists"],
      minlength: [3, "min length is 3"],
      maxlength: [30, "max length is 30"],
    },
    type: {
      type: String,
      required: [true, "category type is required"],
      minlength: [3, "min length is 3"],
      maxlength: [6, "max length is 6"],
    },
    slug: {
      type: String,
      lowercase: true,
    },
    image: String,
  },
  { timestamps: true },
);

const CategoryModel = mongoose.model("Category", categorySchema);

module.exports = CategoryModel;
