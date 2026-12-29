const express=require('express')
const {placeOrder,getMyOrders,getOrderDetails,cancelOrder}=require('../controllers/orderController')
const {authenticate}=require('../middleware/authMiddleware')

const orderRouter=express.Router()

orderRouter.post('/orders',authenticate,placeOrder)
orderRouter.get('/orders',authenticate,getMyOrders)
orderRouter.get('/orders/:orderId',authenticate,getOrderDetails)
orderRouter.patch('/orders/:orderId/cancel',authenticate,cancelOrder)

module.exports={orderRouter}