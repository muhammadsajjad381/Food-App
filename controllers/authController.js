const userModel = require("../models/userModel");
const bcrypt = require("bcryptjs");
const JWT = require("jsonwebtoken");
const registerController = async (req, res) => {
  try {
    const { username, email, password, address, phone, answer } = req.body;
    //VALIDATION
    if (!username || !email || !password || !address || !phone || !answer) {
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

    //Password encryption hashed
    const hashedPassword = await bcrypt.hash(password, 10);

    //register || user
    const user = await userModel.create({
      username,
      email,
      password: hashedPassword,
      address,
      phone,
      answer,
    });
    const userData = user.toObject();
    delete userData.password;

    return res.status(201).send({
      success: true,
      message: "user created successfully",
      user: userData,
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
    //Validation
    if (!email || !password) {
      return res.status(400).send({
        success: false,
        message: "Enter valid data",
      });
    }

    //LOGIN || user
    const user = await userModel.findOne({ email });
    if (!user) {
      return res.status(404).send({
        success: false,
        message: "User Not Found",
      });
    }
    const isMatch = await bcrypt.compare(password, user.password);
    //match the password
    if (!isMatch) {
      return res.status(401).send({
        success: false,
        message: "Invalid",
      });
    }
    // Secret Ket generation
    const token = JWT.sign({ id: user._id }, process.env.JWT_SECRET_KEY, {
      expiresIn: "7d",
    });
    const userData = user.toObject();
    delete userData.password;
    delete userData._id;

    console.log("Email received:", email);
    return res.status(200).send({
      success: true,
      message: "Login successfully",
      token,
      user: userData,
    });
  } catch (error) {
    res.status(500).send({
      success: false,
      message: "Error in Login APi",
      error: error.message,
    });
  }
};

module.exports = { registerController, loginController };
