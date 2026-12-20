const mongoose = require("mongoose");

const subcategorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      trim: true,
      required: [true, "name subcategory is required"],
      unique: [true, "name subcategory is already exists"],
      minlength: [3, "min length is 3"],
      maxlength: [30, "max length is 30"],
    },
    slug: {
      type: String,
      lowercase: true,
    },
    // category: {
    //   type: mongoose.Schema.Types.ObjectId,
    //   ref: "Category",
    //   required: [true, "category is required"],
    // },

    category: {
      _id: { type: mongoose.Schema.Types.ObjectId, required: true },
      name: String,
      type: String,
      slug: String,
    },
    image: String,
  },
  {
    timestamps: true,
  }
);
const SubcategoryModel = mongoose.model("Subcategory", subcategorySchema);

module.exports = SubcategoryModel;
