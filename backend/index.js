const express=require('express')
const cors =require('cors')
const dotenv=require('dotenv')
const {connectDB}=require('./config/db')
const { userRouter } = require('./routes/authRoutes')
const { productRouter } = require('./routes/productRoutes')
const { wishlistRouter } = require('./routes/wishlistRoutes')
const { cartRouter } = require('./routes/cartRoutes')
const { orderRouter } = require('./routes/orderRoutes')

dotenv.config()
const app=express()
// middleware
app.use(cors())
app.use(express.json())

app.use('/',userRouter)
app.use('/',productRouter)
app.use('/',wishlistRouter)
app.use('/',cartRouter)
app.use('/',orderRouter)

const PORT=process.env.PORT||3000

app.listen(PORT,()=>{
    connectDB()
    console.log("server is running on port 3000")  
})


