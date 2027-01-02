const express = require('express')
const router = express.Router();
const authMiddleware = require('../middlewares/authMiddleware');
const { placeOrderController } = require('../controllers/placeOrderController ');

//create order || METHOD POST
router.post('/place', authMiddleware, placeOrderController)

module.exports = router;