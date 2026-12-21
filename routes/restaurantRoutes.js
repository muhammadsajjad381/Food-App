const express = require('express')
const authMiddleware = require('../middlewares/authMiddleware')
const { createRestaurant, getAllRestaurantController, getSingleRestaurant, deleteRestaurantController } = require('../controllers/restaurantController')

const router = express.Router()
// Create Restaurant Route || POST METHOD
router.post('/create', authMiddleware, createRestaurant)
 
// create GETALL Restaurant Route || METHOD GET
router.get('/getAll', getAllRestaurantController)

// GetSingleRestaurantRoute || METHODE GET

router.get('/get/:id', getSingleRestaurant)

// delete RestaurantRoute || METHOD DELETE

router.delete('/delete/:id',authMiddleware, deleteRestaurantController)

module.exports =  router