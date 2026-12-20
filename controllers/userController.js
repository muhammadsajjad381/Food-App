
const bcrypt = require("bcryptjs");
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
    return res.status(200).send({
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
const resetController = async (req, res) => {
  try {
    const {email, newPassword, answer} = req.body
     if(!email || !newPassword || !answer){
      return res.status(500).send({
        success:false,
        message: "provide all field"
      })
    }
    const user = await userModel.findOne({email, answer})
     if(!user){
      return res.status(500).send({
        success:false,
        message: "User Not Found"
      })
    }
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    user.password = hashedPassword
    await user.save()
    res.status(200).send({
      success: true,
      message:"password reset successfully"
    })
  
  } catch (error) {
    res.status(500).send({
      success:false,
      message: "Error in resetPassword API",
      error
    })
  }
}

const deleteController = async (req, res) => {
  try {
    const user = await userModel.findByIdAndDelete(req.userId)
    if(!user){
      return res.status(404).send({
        success:false,
        message:"user Not Found"
      })
    }
    res.status(200).send({
      success:true,
      message:"User deleted successfully"
    })
  } catch (error) {
    console.log(`Error`, error)
    res.status(500).send({
      success: false,
      message: "Error in Delete Api",
      error:error.message
    })
  }
}


module.exports = { getUserController, getUserUpdate, resetController, deleteController };
