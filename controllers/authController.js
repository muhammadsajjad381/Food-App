const userModel = require("../models/userModel");

const registerController = async (req, res) => {
  try {
    const { username, email, password, address, phone } = req.body;
    if (!username || !email || !password || !address || !phone) {
      return res.status(500).send({
        success: false,
        message: "Provide all fields data",
      });
    }

    const existing = await userModel.findOne({ email: email });

    if (existing) {
      res.status(500).send({
        success: false,
        message: "Email already taken",
      });
    }

    const user = userModel.create({
      username,
      email,
      password,
      address,
      phone,
    });
    res.status(201).send({
      success: true,
      message: "user created successfully",
    });
  } catch (error) {
    res.status(404).send({
      success: false,
      message: "error in register user",
      error,
    });
  }
};

const loginController = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      res.status(500).send({
        success: false,
        message: "Enter valid data",
      });
    }
    const user = await userModel.findOne({ email });
    if (!user) {
      res.status(404).send({
        success: false,
        message: "User Not Found",
      });
    }
    res.status(200).send({
      success: true,
      message: "Login successfully",
      user,
    });

    console.log(user);
  } catch (error) {
    res.status(404).send({
      success: false,
      message: "Error in Login APi",
      error,
    });
  }
};

module.exports = { registerController, loginController };
