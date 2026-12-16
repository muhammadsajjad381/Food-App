const express = require('express');
const { registerController, loginController } = require('../controllers/authController');
const router = express.Router()

router.post('/register', registerController)

//LOGIN Route 

router.post('/login', loginController)

module.exports = router