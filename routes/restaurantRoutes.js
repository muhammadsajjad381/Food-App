const express = require('express')
const authMiddleware = require('../middlewares/authMiddleware')
const { createRestaurant } = require('../controllers/restaurantController')

const router = express.Router()

router.post('/create', authMiddleware, createRestaurant)

module.exports =  router