const mongoose=require('mongoose')
const {productModel}=require('../models/Product')
const sneakers=require('./data')
const dotenv=require('dotenv')

dotenv.config()

const insertProducts=async ()=>{
    try{
        await mongoose.connect(process.env.MONGOOSE_CONNECTION,{
            dbName:'kickhub'
        })
        console.log("mongodb connected")
        const products = await productModel.insertMany(sneakers)
        console.log(products.length,"products inserted ")
        console.log("products inserted successfully") 

    }
    catch(err){
        console.log(err.message)

    }
    finally{
        await mongoose.connection.close()
        process.exit(0)
    }

}

insertProducts()