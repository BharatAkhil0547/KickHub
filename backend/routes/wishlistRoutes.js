const express=require('express')
const {addToWishlist,getWishlist,removeFromWishlist,clearWishlist}=require('../controllers/wishlistController')
const {authenticate}=require('../middleware/authMiddleware')


const wishlistRouter=express.Router()

wishlistRouter.get('/wishlist',authenticate,getWishlist)
wishlistRouter.post('/wishlist',authenticate,addToWishlist)
wishlistRouter.delete('/wishlist/:productId',authenticate,removeFromWishlist)
wishlistRouter.delete('/wishlist',authenticate,clearWishlist)


module.exports={wishlistRouter}