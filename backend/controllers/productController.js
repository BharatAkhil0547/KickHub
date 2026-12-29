const {productModel}=require('../models/Product')


// fetch the products based on filter or else no filter
const getProducts=async (req,res)=>{
    try{
        const {brand,size,minPrice,maxPrice,color,rating,sort}=req.query
        const page=Number(req.query.page)||1
        const limit=Number(req.query.limit)||8
        const filter={}
        if(brand){
            const brands=Array.isArray(brand)?brand:[brand]
            filter.brand={$in:brands}
        }
        if(size){
            const sizes=Array.isArray(size)?size:[size]
            filter.sizes={$in:sizes.map((size)=>Number(size))}
        }
        if(minPrice !== undefined || maxPrice !== undefined){
            filter.price={}
            if(minPrice!==undefined){
                filter.price.$gte=Number(minPrice)
            }
            if(maxPrice!==undefined){
                filter.price.$lte=Number(maxPrice)
            }
        }
        if(color){
            filter.color=color
        }
        if(rating){
            filter.rating={$gte:Number(rating)}
        }
        let sortOption={}
        switch(sort){
            case "low":
                sortOption={price:1}
                break
            case "high":
                sortOption={price:-1}
                break
            case "new":
                sortOption={createdAt:-1}
                break
            case 'old':
                sortOption={createdAt:1}
                break
            case 'rating':
                sortOption={rating:-1}
                break
            default:
                sortOption={};
        }
        const skip=(page-1)*limit
        
        const products=await productModel
                                    .find(filter)
                                    .sort(sortOption)
                                    .skip(skip)
                                    .limit(limit)
        const totalProducts=await productModel.countDocuments(filter)
        return res.status(200).json({products:products,totalProducts})

    }
    catch(err){
        return res.status(500).json({message:err.message})
    }
}

const getProductById=async (req,res)=>{
    
    try{
        const id=req.params.id
        const product=await productModel.findById(id)
        if (!product){
            return res.status(400).json({'message':'Product Not Found'})
        }
        return res.status(200).json({'product':product})

    }
    catch(err){
        return res.status(500).json({'message':err.message})
    }

}




module.exports={getProducts,getProductById}