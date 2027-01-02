const mongoose = require("mongoose");
const Order = require("../models/orderModel");
const Food = require("../models/foodModel");
const Restaurant = require("../models/resturantModel");

//create order
const placeOrderController = async (req, res) => {
  try {
    const { foods, payment, restaurant, deliveryAddress } = req.body || {};

    // 1. Validation
    if (!foods || !Array.isArray(foods) || foods.length === 0) {
      return res.status(400).json({
        success: false,
        message: " Please provide at least one food item",
      });
    }

    if (!restaurant || !deliveryAddress) {
      return res.status(400).json({
        success: false,
        message: "Restaurant ID and delivery address are required",
      });
    }

    if (!mongoose.Types.ObjectId.isValid(restaurant)) {
      return res.status(400).json({
        success: false,
        message: "restaurant ID format",
      });
    }
    const existingRestaurant = await Restaurant.findById(restaurant);
    if (!existingRestaurant) {
      return res.status(404).json({
        success: false,
        message: "Restaurant not found",
      });
    }
    const verifiedFoods = [];
    for (const item of foods) {
      const foodId = item.food || item._id;
      const quantity = Number(item.quantity) || 1;

      if (!mongoose.Types.ObjectId.isValid(foodId)) {
        return res.status(400).json({
          success: false,
          message: `Invalid food ID format ${foodId}`,
        });
      }
      if (quantity < 1) {
        return res.status(400).json({
          success: false,
          message: "Item quantity must be at least 1",
        });
      }
      const dbFood = await Food.findById(foodId);

      if (!dbFood) {
        return res.status(404).json({
          success: false,
          message: `Food item not found with ID: ${foodId}`,
        });
      }

      if (!dbFood.isAvailable) {
        return res.status(400).json({
          success: false,
          message: `"${dbFood.title}" is unavailable`,
        });
      }

      if (dbFood.restaurant.toString() !== restaurant) {
        return res.status(400).json({
          success: false,
          message: `"${dbFood.title}" does not belong to the selected restaurant`,
        });
      }

      verifiedFoods.push({
        food: dbFood._id,
        quantity,
        price: dbFood.price,
      });
    }

    const newOrder = new Order({
      foods: verifiedFoods,
      payment: payment || { method: "COD", status: "pending" },
      buyer: req.userId,
      restaurant,
      deliveryAddress,
    });

    await newOrder.save();

    res.status(201).json({
      success: true,
      message: "Order placed successfully",
      order: newOrder,
    });
  } catch (error) {
    console.error("Place Order Error:", error);
    res.status(500).json({
      success: false,
      message: "Error in Place Order API",
      error: error.message,
    });
  }
};

//getOrder
const getMyOrdersController = async (req, res) => {
  try {
    const orders = await Order.find({ buyer: req.userId })
      .populate("restaurant", "title imageUrl coords.address")
      .populate("foods.food", "title imageUrl")
      .sort({ createdAt: -1 })
      .select("-__v");

    if (!orders || orders.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Not found any order of this user",
      });
    }

    res.status(200).json({
      success: true,
      totalOrder: orders.length,
      orders,
    });
  } catch (error) {
    console.error("Get My Orders Error:", error);
    res.status(500).json({
      success: false,
      message: "Error in Get My Orders API",
      error: error.message,
    });
  }
};

//updateOrder
const updateOrderStatusController = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body || {};

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid order ID format',
      });
    }

    const allowedStatuses = ['preparing', 'on the way', 'delivered', 'cancelled'];
    if (!status || !allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: `Invalid status. Allowed values: ${allowedStatuses.join(', ')}`,
      });
    }

    const order = await Order.findById(id);
    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found',
      });
    }

    const restaurant = await Restaurant.findById(order.restaurant);
    if (!restaurant) {
      return res.status(404).json({
        success: false,
        message: 'Associated restaurant not found',
      });
    }

    if (restaurant.owner.toString() !== req.userId) {
      return res.status(403).json({
        success: false,
        message: ' Only the restaurant owner can update this order status',
      });
    }

    order.status = status;
    if (status === 'delivered' && order.payment?.method === 'COD') {
      order.payment.status = 'paid';
    }

    await order.save();

    res.status(200).json({
      success: true,
      message: `Order status updated to "${status}"`,
      order,
    });
  } catch (error) {
    console.error('Update Order Status Error', error);
    res.status(500).json({
      success: false,
      message: 'Error in Update Order Status API',
      error: error.message,
    });
  }
};
module.exports = { placeOrderController, getMyOrdersController, updateOrderStatusController };
