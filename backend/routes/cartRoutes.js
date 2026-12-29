const express=require('express')
const {addToCart,getCart,updateCartQuantity,removeFromCart,clearCart}=require('../controllers/cartController')
const { authenticate } = require('../middleware/authMiddleware')


const cartRouter=express.Router()

cartRouter.post('/cart',authenticate,addToCart)
cartRouter.get('/cart',authenticate,getCart)
cartRouter.patch('/cart/:productId',authenticate,updateCartQuantity)
cartRouter.delete('/cart/:productId',authenticate,removeFromCart)
cartRouter.delete('/cart',authenticate,clearCart)

module.exports={cartRouter}