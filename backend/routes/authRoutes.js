const express=require('express')
const {signup,login,updateProfile}=require('../controllers/authController')
const {authenticate}=require('../middleware/authMiddleware')

const userRouter=express.Router()

userRouter.post('/signup',signup)
userRouter.post('/login',login)
userRouter.post('/profile',authenticate,updateProfile)

module.exports={userRouter}