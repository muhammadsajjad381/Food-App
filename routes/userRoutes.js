const express = require('express');
const { getUserController, getUserUpdate, resetController, deleteController } = require('../controllers/userController');
const authMiddleware = require('../middlewares/authMiddleware');
const router = express.Router()

//Register user || POST
router.get('/getUser',authMiddleware, getUserController)
// Update PROFILE 
router.put('/updateUser', authMiddleware, getUserUpdate)
// Reset password
router.post('/reserPassword', authMiddleware, resetController)

// Delete User Account
router.delete('/deleteUser', authMiddleware, deleteController)


module.exports = router