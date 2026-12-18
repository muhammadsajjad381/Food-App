const express = require('express');
const { getUserController, getUserUpdate } = require('../controllers/userController');
const authMiddleware = require('../middlewares/authMiddleware');
const router = express.Router()

//Register user || POST
router.get('/getUser',authMiddleware, getUserController)

router.put('/updateUser', authMiddleware, getUserUpdate)

module.exports = router