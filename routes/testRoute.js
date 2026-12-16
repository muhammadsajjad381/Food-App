const express = require('express')
const { testUserController } = require('../controllers/testController')
const router = express.Router()

//Get || POST || PATCH || DELETE || UPDATE
 router.get('/test-user', testUserController)

module.exports = router;