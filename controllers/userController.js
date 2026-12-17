
const userModel = require("../models/userModel");

// GET USER INFO
const getUserController = async (req, res) => {
  try {
    // Find user by ID
    const user = await userModel.findById(req.userId).select("-password -_id");

    if (!user) {
      return res.status(404).send({
        success: false,
        message: "User Not Found",
      });
    }

    // Hide password
    user.password = undefined;

    return res.status(200).send({
      success: true,
      message: "User Get Successfully",
      user,
    });

  } catch (error) {
    console.error("GET USER ERROR:", error);

    return res.status(500).send({
      success: false,
      message: "Error in user API",
    });
  }
};

module.exports = { getUserController };
