const mongoose = require('mongoose');

const foodSchema = new mongoose.Schema(
     {
    title: {
      type: String,
      required: [true, 'Food title is required'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Food description is required'],
    },
    price: {
      type: Number,
      required: [true, 'Food price is required'],
      min: 0,
    },
    imageUrl: {
      type: String,
      default: 'https://placeholder.com',
    },
    foodTags: {
      type: String, // e.g., "Spicy, Best Seller, Halal"
    },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Category',
      required: [true, 'Category ID is required'],
    },
    restaurant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Restaurant',
      required: [true, 'Restaurant ID is required'],
    },
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    code: {
      type: String,
    },
    isAvailable: {
      type: Boolean,
      default: true,
    },
    rating: {
      type: Number,
      default: 5,
      min: 1,
      max: 5,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Foods', foodSchema)