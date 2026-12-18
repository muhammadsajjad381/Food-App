const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: [true, "user name is requiredd"],
    },
    email: {
      type: String,
      required: [true, "user email is requiredd"],
      unique: true,
    },
    password: {
      type: String,
      required: [true, "user password is requiredd"],
    },
    address: {
      type: Array,
    },
    phone: {
      type: String,
      required: [true, "user phone no is requiredd"],
    },
    userType: {
      type: String,
      required: [true, "user type is required"],
      default: "client",
      enum: ["client", "admin", "vendor", "driver"],
    },
    profile: {
      type: String,
      default:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFRPWm9XgiagoZOS1r5UmtkqOScHUn9Y86fr3d9EgcIg&s=10",
    },
    answer:{
      type: String,
      required:[true, "answer is required"]
    }
  },
  { timestamps: true },
);

module.exports = mongoose.model("user", userSchema);
