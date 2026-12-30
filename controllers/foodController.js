const mongoose = require("mongoose");
const Food = require("../models/foodModel");
const Restaurant = require("../models/resturantModel");

// CREATE FOOD ITEM
const createFoodController = async (req, res) => {
  try {
    const {
      title,
      description,
      price,
      imageUrl,
      foodTags,
      category,
      restaurant,
      code,
      isAvailable,
      rating,
    } = req.body || {};

    if (
      !title ||
      !description ||
      price === undefined ||
      !category ||
      !restaurant
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Please provide title, description, price, category ID, and restaurant ID",
      });
    }

    if (
      !mongoose.Types.ObjectId.isValid(restaurant) ||
      !mongoose.Types.ObjectId.isValid(category)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid restaurant or category ID format",
      });
    }

    // Optional: Verify the restaurant exists and belongs to the logged-in user

    const existingRestaurant = await Restaurant.findById(restaurant);
    if (!existingRestaurant) {
      return res.status(404).json({
        success: false,
        message: "Restaurant not found",
      });
    }

    if (existingRestaurant.owner.toString() !== req.userId) {
      return res.status(403).json({
        success: false,
        message: "Forbidden: You can only add food to your own restaurant",
      });
    }

    const newFood = new Food({
      title,
      description,
      price,
      imageUrl,
      foodTags,
      category,
      restaurant,
      owner: req.userId,
      code,
      isAvailable,
      rating,
    });

    await newFood.save();

    res.status(201).json({
      success: true,
      message: "New food item created successfully",
      food: newFood,
    });
  } catch (error) {
    console.error("Create Food Error:", error);
    res.status(500).json({
      success: false,
      message: "Error in Create Food API",
      error: error.message,
    });
  }
};
