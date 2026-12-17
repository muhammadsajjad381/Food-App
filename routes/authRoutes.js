const express = require('express');
const { registerController, loginController } = require('../controllers/authController');
const router = express.Router()

//Register user
router.post('/register', registerController)

//LOGIN Route 
router.post('/login', loginController)

module.exports = router