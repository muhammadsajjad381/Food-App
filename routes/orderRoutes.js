const express = require('express')
const router = express.Router();
const authMiddleware = require('../middlewares/authMiddleware');
const { placeOrderController, getMyOrdersController, updateOrderStatusController } = require('../controllers/placeOrderController ');

//create order || METHOD POST
router.post('/place', authMiddleware, placeOrderController)

//getMyOrder || METHOD GET
router.get('/my-orders', authMiddleware, getMyOrdersController)

// update order by id || METHOD PUT
router.put('/status/:id', authMiddleware, updateOrderStatusController)

module.exports = router;