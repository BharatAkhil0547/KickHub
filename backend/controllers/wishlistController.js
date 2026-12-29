const {wishlistModel}=require('../models/Wishlist')
const {productModel}=require('../models/Product')

const addToWishlist=async (req,res)=>{
    try{
        const userId=req.user.userId
        const productId=req.body.productId

        if(!productId){
            return res.status(400).json({message:'Product ID is required'})
        }
        
        const product=await productModel.findById(productId)
        
        if(!product){
            return res.status(400).json({message:'Product Not Found'})
        }
        let wishlist= await wishlistModel.findOne({userId:userId})
        if(!wishlist){
            wishlist=await wishlistModel.create({
                userId:userId,
                products:[productId]
            })
        }
        else{
            const alreadyExists=wishlist.products.some((id)=>id.toString()===productId)
            if(alreadyExists){
                return res.status(400).json({message:'Product Already in Wishlist'})
            }
            wishlist.products.push(productId)
            await wishlist.save()

        }
        return res.status(200).json({message:'Product added to Wishlist',wishlist})

    }
    catch(err){
        return res.status(500).json({message:err.message})
    }

}
const getWishlist=async (req,res)=>{
    
    try{
        const userId=req.user.userId
        const wishlist=await wishlistModel.findOne({userId:userId}).populate('products')
        
        if(!wishlist){
            return res.status(200).json({message:'No Wishlist Products',products:[]})
        }
        const products=wishlist.products
        return res.status(200).json({products:products})

    }
    catch(err){
        console.log(err)
        return res.status(500).json({message:err.message})
    }

}

const removeFromWishlist=async (req,res)=>{
    try{
        const userId=req.user.userId
        const productId=req.params.productId
        const wishlist=await wishlistModel.findOne({userId:userId})
        if(!wishlist){
            return res.status(400).json({message:'wishlist not found'})
        }
        wishlist.products=wishlist.products.filter((id)=>id.toString()!==productId)
        await wishlist.save()
        await wishlist.populate('products')
        return res.status(200).json({message:'removed from wishlist',products:wishlist})
    }
    catch(err){
        return res.status(500).json({message:err.message})
    }
}

const clearWishlist=async (req,res)=>{
    try{
        const userId=req.user.userId
        const wishlist=await wishlistModel.findOne({userId:userId})
        if(!wishlist){
            return res.status(400).json({message:"No products Found"})
        }
        wishlist.products.splice(0,wishlist.products.length)
        await wishlist.save()
        return res.status(200).json({message:'Cleared Successful'})
    }
    catch(err){
        return res.status(500).json({message:err.message})
    }
}

module.exports={addToWishlist,getWishlist,removeFromWishlist,clearWishlist}