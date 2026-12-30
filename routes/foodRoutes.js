const express = require('express');
const authMiddleware = require('../middlewares/authMiddleware');
const { createFoodController, getAllFoodsController, getSingleFoodController, getFoodsByRestaurantController, updateFoodController, deleteFoodController } = require('../controllers/foodController');
const router = express.Router();

// CREATE FOOD || POST
router.post('/create', authMiddleware, createFoodController)

// GET ALL FOODS || GET
router.get('/getAll', getAllFoodsController)

// GET SINGLE FOOD BY ID || GET
router.get('/get/:id', getSingleFoodController)

// GET FOODS BY RESTAURANT ID || GET
router.get('/resturant/:id', getFoodsByRestaurantController)

// UPDATE FOOD || PUT
router.put('/update/:id', authMiddleware, updateFoodController)

// DELETE FOOD || DELETE
router.delete('/delete/:id', authMiddleware, deleteFoodController)

module.exports = router