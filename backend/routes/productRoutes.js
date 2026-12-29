const express=require('express')
const {getProducts,getProductById}=require('../controllers/productController')

const productRouter=express.Router()

productRouter.get('/products',getProducts)
productRouter.get('/products/:id',getProductById)
// filter part

module.exports={productRouter}