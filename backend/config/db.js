const mongoose= require('mongoose')
const dotenv= require('dotenv')

dotenv.config()

const connectDB=async ()=>{
    try{
        await mongoose.connect(process.env.MONGOOSE_CONNECTION,
        {dbName:'kickhub'})
    
        console.log('MongoDB connected Succesfully')
        console.log("Databade:", mongoose.connection.name)
    }
    catch(err){
        console.log('connection failed',err.message)
    }
} 

module.exports= {connectDB}