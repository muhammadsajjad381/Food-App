const userModel = require("../models/userModel")

const registerController =  async (req, res) => {
    try {
        const { username, email, password, address, phone} = req.body
    if(!username || !email || !password || !address || !phone ){
        return res
        .status(500)
        .send({
            success:false,
            message: 'Provide all fields data'
        })
    }

    const existing = await userModel.findOne({email:email})

    if(existing) {
        res.status(500).send({
            success:false,
            message: 'Email already taken'
        })
    }

    const user = userModel.create({
        username,
        email,
        password,
        address,
        phone
    })
    res.status(201).send({
        success: true,
        message: 'user created successfully'
    })
    } catch (error) {
         res.status(404).send({
            success:false,
            message: "error in register user",
            error
        })
    }
}

module.exports = {registerController}