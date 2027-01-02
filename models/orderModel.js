const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    foods: [
      {
        food: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Foods",
          required: [true, "Food ID is required"],
        },
        quantity: {
          type: Number,
          required: true,
          min: [1, "Quantity must be at least 1"],
          default: 1,
        },
        price: {
          type: Number,
          required: [true, "Item price is required"],
          min: 0,
        },
      },
    ],
    totalAmount: {
      type: Number,
      required: true,
      default: 0,
    },

    payment: {
      method: {
        type: String,
        enum: ["COD", "Card", "Online"],
        default: "COD",
      },
      status: {
        type: String,
        enum: ["pending", "paid", "failed"],
        default: "pending",
      },
      transactionId: {
        type: String,
      },
    },

    buyer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "Buyer ID is required"],
    },
    restaurant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Restaurant",
      required: [true, "Restaurant ID is required"],
    },

    deliveryAddress: {
      type: String,
      required: [true, "Delivery address is required"],
    },

    status: {
      type: String,
      enum: ["preparing", "on the way", "delivered", "cancelled"],
      default: "preparing",
    },
  },
  { timestamps: true },
);

orderSchema.pre("validate", function (next) {
  if (this.foods && this.foods.length > 0) {
    this.totalAmount = this.foods.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0,
    );
  } else {
    this.totalAmount = 0;
  }

});

module.exports = mongoose.model('Orders', orderSchema)