const Category = require("../models/categoryModel");
const mongoose = require('mongoose');

const createCategoryController = async (req, res) => {
  try {
    const { title, imageUrl } = req.body || {};

    if (!title) {
      return res.status(400).json({
        success: false,
        message: "Please provide a category title",
      });
    }

    //  already exists
    const existingCategory = await Category.findOne({
      title: { $regex: new RegExp(`^${title.trim()}$`, "i") },
    });

    const newCategory = new Category({
      title,
      imageUrl,
      createdBy: req.userId, // From authMiddleware
    });

    await newCategory.save();
    res.status(201).json({
      success: true,
      message: "Category created successfully",
      category: newCategory,
    });
  } catch (error) {
    console.error("Create Category Error:", error);
    res.status(500).json({
      success: false,
      message: "Error in Create Category API",
      error: error.message,
    });
  }
};

// GET All categor
const getAllCategoriesController = async (req, res) => {
  try {
    const categories = await Category.find({}).select("-__v");

    if (!categories || categories.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No categories found",
      });
    }

    res.status(200).json({
      success: true,
      totalCount: categories.length,
      categories,
    });
  } catch (error) {
    console.error("Get All Categories Error:", error);
    res.status(500).json({
      success: false,
      message: "Error in Get All Categories API",
      error: error.message,
    });
  }
};

// UPDATE CATEGORY BY ID

const updateCategoryController = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, imageUrl } = req.body || {};

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid category ID format",
      });
    }

    const category = await Category.findById(id);

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "No category found with this ID",
      });
    }

    if (category.createdBy.toString() !== req.userId) {
      return res.status(403).json({
        success: false,
        message: "Forbidden: You are not authorized to update this category",
      });
    }
    const updatedCategory = await Category.findByIdAndUpdate(
      id,
      { title, imageUrl },
      { new: true, runValidators: true },
    ).select("-__v");

    res.status(200).json({
      success: true,
      message: "Category updated successfully",
      category: updatedCategory,
    });
  } catch (error) {
    console.error("Update Category Error:", error);
    res.status(500).json({
      success: false,
      message: "Error in Update Category API",
      error: error.message,
    });
  }
};

// DELETE CATEGORY BY ID
const deleteCategoryController = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid category ID format',
      });
    }

    const category = await Category.findById(id);

    if (!category) {
      return res.status(404).json({
        success: false,
        message: 'No category found with this ID',
      });
    }

    // Ownership check
    if (category.createdBy.toString() !== req.userId) {
      return res.status(403).json({
        success: false,
        message: 'Forbidden: You are not authorized to delete this category',
      });
    }

    await Category.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: 'Category deleted successfully',
    });
  } catch (error) {
    console.error('Delete Category Error:', error);
    res.status(500).json({
      success: false,
      message: 'Error in Delete Category API',
      error: error.message,
    });
  }
};

module.exports = { createCategoryController, getAllCategoriesController, updateCategoryController, deleteCategoryController}
