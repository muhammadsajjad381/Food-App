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

// GET ALL FOODS
const getAllFoodsController = async (req, res) => {
  try {
    const foods = await Food.find({})
      .populate("category", "title imageUrl")
      .populate("restaurant", "title coords.address")
      .select("-__v");

    if (!foods || foods.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No food items found",
      });
    }
    res.status(200).json({
      success: true,
      totalCount: foods.length,
      foods,
    });
  } catch (error) {
    console.error("Get All Foods Error:", error);
    res.status(500).json({
      success: false,
      message: "Error in Get All Foods API",
      error: error.message,
    });
  }
};

// GET SINGLE FOOD BY ID
const getSingleFoodController = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid food ID format",
      });
    }

    const food = await Food.findById(id)
      .populate("category", "title")
      .populate("restaurant", "title time coords")
      .select("-__v");

    if (!food) {
      return res.status(404).json({
        success: false,
        message: "No food item found with this ID",
      });
    }

    res.status(200).json({
      success: true,
      food,
    });
  } catch (error) {
    console.error("Get Single Food Error:", error);
    res.status(500).json({
      success: false,
      message: "Error in Get Single Food API",
      error: error.message,
    });
  }
};

// GET FOODS BY RESTAURANT ID (MENU VIEW)

const getFoodsByRestaurantController = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid restaurant ID format",
      });
    }

    const foods = await Food.find({ restaurant: id })
      .populate("category", "title")
      .select("-__v");

    if (!foods || foods.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No food items found for this restaurant",
      });
    }
    res.status(200).json({
      success: true,
      totalCount: foods.length,
      foods,
    });
  } catch (error) {
    console.error("Get Foods By Restaurant Error:", error);
    res.status(500).json({
      success: false,
      message: "Error in Get Foods By Restaurant API",
      error: error.message,
    });
  }
};

// UPDATE FOOD BY ID (OWNER ONLY)

const updateFoodController = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid food ID format",
      });
    }

    const food = await Food.findById(id);
    if (!food) {
      return res.status(404).json({
        success: false,
        message: "No food item found with this ID",
      });
    }
    if (food.owner.toString() !== req.userId) {
      return res.status(403).json({
        success: false,
        message: "Forbidden: You are not authorized to update this food item",
      });
    }

    const updateData = { ...(req.body || {}) };
    delete updateData.owner;

    const updatedFood = await Food.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    }).select("-__v");
    res.status(200).json({
      success: true,
      message: "Food item updated successfully",
      food: updatedFood,
    });
  } catch (error) {
    console.error("Update Food Error:", error);
    res.status(500).json({
      success: false,
      message: "Error in Update Food API",
      error: error.message,
    });
  }
};

// DELETE FOOD BY ID (OWNER ONLY)

const deleteFoodController = async (req, res) => { 
  try {
     const { id } = req.params;

      if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid food ID format',
      });
    }

     const food = await Food.findById(id);
    if (!food) {
      return res.status(404).json({
        success: false,
        message: 'No food item found with this ID',
      });
    }

     if (food.owner.toString() !== req.userId) {
      return res.status(403).json({
        success: false,
        message: 'Forbidden: You are not authorized to delete this food item',
      });
    }

    await Food.findByIdAndDelete(id);

      res.status(200).json({
      success: true,
      message: 'Food item deleted successfully',
    });
} catch (error) {
    console.error('Delete Food Error:', error);
    res.status(500).json({
      success: false,
      message: 'Error in Delete Food API',
      error: error.message,
    });
}
}

module.exports = {
  createFoodController,
  getAllFoodsController,
  getSingleFoodController,
  getFoodsByRestaurantController,
  updateFoodController,
  deleteFoodController
};
