const userModel = require("../models/userModel");
const bcrypt = require("bcryptjs");
const registerController = async (req, res) => {
  try {
    const { username, email, password, address, phone } = req.body;
    if (!username || !email || !password || !address || !phone) {
      return res.status(500).send({
        success: false,
        message: "Provide all fields data",
      });
    }

    const existing = await userModel.findOne({ email });

    if (existing) {
      return res.status(500).send({
        success: false,
        message: "Email already taken",
      });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await userModel.create({
      username,
      email,
      password: hashedPassword,
      address,
      phone,
    });
    res.status(201).send({
      success: true,
      message: "user created successfully",
      user,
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
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400).send({
        success: false,
        message: "Enter valid data",
      });
    }
    const user = await userModel.findOne({ email });
    if (!user) {
      return res.status(404).send({
        success: false,
        message: "User Not Found",
      });
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      res.status(401).send({
        success: false,
        message: "Invalid",
      });
    }
    const userData = user.toObject();
    delete userData.password;

    console.log("Email received:", email);
    return res.status(200).send({
      success: true,
      message: "Login successfully",
      user: userData,
    });

    console.log(user);
    console.log("User:", user);
    console.log("Password Match:", isMatch);
  } catch (error) {
    res.status(500).send({
      success: false,
      message: "Error in Login APi",
      error,
    });
  }
};

module.exports = { registerController, loginController };
