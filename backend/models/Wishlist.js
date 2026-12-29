const mongoose=require('mongoose')

const wishlistSchema=new mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
        required:true,
        unique:true
    },
    products:[
        {
            type:mongoose.Schema.Types.ObjectId,
            ref:'Product'
        }
    ]
},{timestamps:true})

const wishlistModel=mongoose.model('wishlist',wishlistSchema)


module.exports={wishlistModel}
