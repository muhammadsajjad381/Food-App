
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

const getUserUpdate = async (req, res) => {
  try {
    const {username, address, phone} = req.body;
    const user = await userModel.findById(req.userId)
    if(!user){
      return res.status(404).send({
        success:false,
        message: "user not found"
      })
    }
    // update
    if(username) user.username = username;
    if(address) user.address = address;
    if(phone) user.phone = phone
    //saved user
    await user.save()
    return res.status(201).send({
      success: true,
      message: "User Updated"
    })
  } catch (error) {
    res.status(404).send({
      success:false,
      message: "Error in Update Api",
      error
    })
  }

}

module.exports = { getUserController, getUserUpdate };
