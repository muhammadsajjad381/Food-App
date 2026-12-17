const express = require('express');
const { getUserController } = require('../controllers/userController');
const authMiddleware = require('../middlewares/authMiddleware');
const router = express.Router()

//Register user || POST
router.get('/getUser',authMiddleware, getUserController)

module.exports = router