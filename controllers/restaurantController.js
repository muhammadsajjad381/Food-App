const Restaurant = require("../models/resturantModel");
const createRestaurant = async (req, res) => {
  try {
    // create res
    const {
      title,
      imageUrl,
      foods,
      time,
      pickup,
      delivery,
      isOpen,
      logoUrl,
      rating,
      ratingCount,
      code,
      coords,
    } = req.body || {};
     if(!title){
        return res.status(401).js({
            success: false,
            message: "User title is required"
        })
     }

     const newResturant = new Restaurant({
        title,
      imageUrl,
      foods,
      time,
      pickup,
      delivery,
      isOpen,
      logoUrl,
      rating,
      ratingCount,
      code,
      coords,
      owner: req.userId,
     })

     res.status(201).send({
        success: true,
        message: "Resturant created successfully",
        restaurant: newResturant
     })
   await newResturant.save()
  } catch (error) {
    res.status(500).send({
        success: false,
        message: "Error in Resturant API",
        error: error.message
    })
  }
};
module.exports = { createRestaurant }