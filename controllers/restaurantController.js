const Restaurant = require("../models/resturantModel");
// createRestaurant
const createRestaurant = async (req, res) => {
  try {
    // create res
    const {
      title,
      imageUrl,
      foods,
      time,
      pickup,
      delivery,
      isOpen,
      logoUrl,
      rating,
      ratingCount,
      code,
      coords,
    } = req.body || {};
    if (!title) {
      return res.status(401).js({
        success: false,
        message: "User title is required",
      });
    }

    const newResturant = new Restaurant({
      title,
      imageUrl,
      foods,
      time,
      pickup,
      delivery,
      isOpen,
      logoUrl,
      rating,
      ratingCount,
      code,
      coords,
      owner: req.userId,
    });

    res.status(201).send({
      success: true,
      message: "Resturant created successfully",
      restaurant: newResturant,
    });
    await newResturant.save();
  } catch (error) {
    res.status(500).send({
      success: false,
      message: "Error in Resturant API",
      error: error.message,
    });
  }
};
// getAllRestaurant
const getAllRestaurantController = async (req, res) => {
  try {
    const restaurants = await Restaurant.find({}).select("-__v");
    //  Validation
    if (!restaurants || restaurants.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No restaurants found",
      });
    }
    res.status(200).send({
      success: true,
      totalCount: restaurants.length,
      restaurants,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error in Get All Restaurant API",
      error: error.message,
    });
  }
};

// getSingleRestaurantById
const getSingleRestaurant = async (req, res) => {
  try {
    const RestaurantId = req.params.id;

    // validation
    if (!RestaurantId) {
      return res.status(400).send({
        success: false,
        message: "Please provide a restaurant ID",
      });
    }
    const restaurant = await Restaurant.findById(RestaurantId);
    // validation
    if (!restaurant) {
      return res.status(404).send({
        success: false,
        message: "No restaurant found with this ID",
      });
    }
    res.status(200).send({
      success: true,
      message: "Restaurant Found Successfully",
      restaurant,
    });
  } catch (error) {
    res.status(500).send({
      success: false,
      message: "error in getOneRestaurant API",
      error: error.message,
    });
  }
};

// delete Restaurant
const deleteRestaurantController = async (req, res) => {
  try {
    const restaurantId = req.params.id;
    if (!restaurantId) {
      return res.status(400).send({
        success: false,
        message: "Please provide restaurantId",
      });
    }
    const restaurant = await Restaurant.findById(restaurantId);
    if (!restaurant) {
      return res.status(404).send({
        success: false,
        message: "No restaurant found with this ID",
      });
    }

    if (restaurant.owner.toString() !== req.userId) {
      return res.status(403).json({
        success: false,
        message: "Forbidden: You are not authorized to delete this restaurant",
      });
    }

    await Restaurant.findByIdAndDelete(restaurantId);

    res.status(200).json({
      success: true,
      message: "Restaurant deleted successfully",
    });
  } catch (error) {
    (console.log(error),
      res.status(500).send({
        success: false,
        message: "Error in Delete Route",
        error: error.message,
      }));
  }
};
module.exports = {
  createRestaurant,
  getAllRestaurantController,
  getSingleRestaurant,
  deleteRestaurantController,
};
