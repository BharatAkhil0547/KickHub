const {orderModel}=require('../models/Order')
const {cartModel}=require('../models/Cart')
const {productModel}=require('../models/Product')

const placeOrder=async (req,res)=>{
    try{
        const userId=req.user.userId
        const {paymentMethod,shippingAddress}=req.body
        
        const cart=await cartModel.findOne({userId})

        if(!cart || cart.products.length===0){
            return res.status(400).json({message:'Cart is Empty'})
        }

        // checking or validating the payment method
        if (!["Stripe","UPI","COD"].includes(paymentMethod)){
            return res.status(400).json({message:"Invalid Payment Method"})
        }
        // checking or validation the shipping address
        if( !shippingAddress || 
            !shippingAddress.fullName||
            !shippingAddress.phone ||
            !shippingAddress.email ||
            !shippingAddress.address ||
            !shippingAddress.city || 
            !shippingAddress.state ||
            !shippingAddress.pincode){
                return res.status(400).json({message:'Shipping Address is Required'})

            }
        const orderProducts=[]
        for(const item of cart.products){
            const product=await productModel.findById(item.productId)
            if(!product){
                return res.status(400).json({message:'Product Not Found'})
            }
            const price=Number(product.price)
            orderProducts.push({
                productId:product._id,
                name:product.name,
                image:Array.isArray(product.image)?product.image[0]:product.image,
                quantity:item.quantity,
                selectedSize:item.selectedSize,
                price:price
            })
        }
        const totalQuantity=orderProducts.reduce((total,item)=>total+item.quantity,0)

        const totalPrice=orderProducts.reduce((total,item)=>total+item.price*item.quantity,0)

        const order=await orderModel.create({
            user:userId,
            products:orderProducts,
            totalQuantity,
            totalPrice,
            paymentMethod,
            shippingAddress
        })

        cart.products=[]
        await cart.save()
        return res.status(200).json({message:"Order Placed Successfully",order})

    }
    catch(err){
        return res.status(500).json({message:err.message})
    }

}

const getMyOrders=async (req,res)=>{
    try{
        const userId=req.user.userId
         const orders = await orderModel
            .find({ user: userId })
            .populate('products.productId')
            .sort({ createdAt: -1 });
        if(!orders || orders.length===0){
            return res.status(400).json({message:'No Orders Found'})
        }
        // await orders.populate('products.productId').sort({'createdAt':-1})
        return res.status(200).json({message:'All Orders',orders})

    }
    catch(err){
        return res.status(500).json({message:err.message})
    }

}

const getOrderDetails=async (req,res)=>{
    try{
        const userId=req.user.userId
        const orderId=req.params.orderId
        const order=await orderModel.findOne({
            _id:orderId,
            user:userId
        }).populate("products.productId")
        if(!order){
            return res.status(400).json({message:"Order Not Found"})
        }
        return res.status(200).json({message:"Order Details",order})
        
        
    }
    catch(err){
        return res.status(500).json({message:err.message})
    }
}

const cancelOrder= async (req,res)=>{
    try{
        const userId=req.user.userId
        const orderId=req.params.orderId
        const order=await orderModel.findOne({
            _id:orderId,
            user:userId            
        })
        if(!order){
            return res.status(400).json({message:'No Order Found'})
        }
        if(order.orderStatus==='Delivered' || order.orderStatus==='Cancelled'){
            return res.status(400).json({message:'Order Cannot be Cancelled'})
        }
        order.orderStatus='Cancelled'
        await order.save()
        await order.populate('products.productId')

        return res.status(200).json({message:'Order Cancelled Successfully',order})

    }
    catch(err){
        return res.status(500).json({message:err.message})
    }

}

module.exports={placeOrder,getMyOrders,getOrderDetails,cancelOrder}