const {cartModel}=require('../models/Cart')
const {productModel}=require('../models/Product')

const addToCart = async (req, res) => {
    try {
        const userId = req.user.userId;
        const productId = req.body.productId;
        const selectedSize = Number(req.body.selectedSize);

        if (!productId || !selectedSize) {
            return res.status(400).json({
                message: 'Product ID and selected size are required'
            });
        }

        // Check whether the product exists
        const product = await productModel.findById(productId);

        if (!product) {
            return res.status(404).json({
                message: 'Product Not Found'
            });
        }

        // Check whether the selected size is available
        if (!product.sizes.includes(selectedSize)) {
            return res.status(400).json({
                message: 'Selected size is not available'
            });
        }

        // Find the logged-in user's cart
        let cart = await cartModel.findOne({ userId });

        // If cart doesn't exist, create it
        if (!cart) {
            cart = await cartModel.create({
                userId,
                products: [{
                    productId,
                    quantity: 1,
                    selectedSize
                }]
            });
        } else {
            // Check same product and same size
            const existingProduct = cart.products.find(
                (item) =>
                    item.productId.toString() === productId &&
                    item.selectedSize === selectedSize
            );

            if (existingProduct) {
                existingProduct.quantity += 1;
            } else {
                cart.products.push({
                    productId,
                    quantity: 1,
                    selectedSize
                });
            }

            await cart.save();
        }
        await cart.populate('products.productId');


        return res.status(200).json({
            message: 'Product added to cart',
            cart
        });

    } catch (err) {
        return res.status(500).json({
            message: err.message
        });
    }
};



const getCart = async (req, res) => {
    try {
        const userId = req.user.userId;

        const cart = await cartModel
            .findOne({ userId })
            .populate('products.productId');

        if (!cart) {
            return res.status(200).json({
                message: 'No Products in Cart',
                products: []
            });
        }

        return res.status(200).json({
            message: 'Cart Products',
            products: cart.products
        });

    } catch (err) {
        return res.status(500).json({
            message: err.message
        });
    }
}

const updateCartQuantity=async (req,res)=>{
    try{
        const userId=req.user.userId
        const productId=req.params.productId
        const selectedSize=Number(req.body.selectedSize)
        const quantity=Number(req.body.quantity)

        const product=await productModel.findById(productId)
        if(!product){
            return res.status(400).json({message:'Product Not Found'})
        }
        const cart=await cartModel.findOne({userId:userId})
        if(!cart){
            return res.status(400).json({message:'No products in Cart'})
        }
        const cartProduct=cart.products.find((item)=>(item.productId.toString()===productId) && (item.selectedSize===selectedSize))
        if(!cartProduct){
            return res.status(404).json({message: 'Product not found in Cart'});
        }
        cartProduct.quantity=quantity
        await cart.save()
        await cart.populate("products.productId");
        return res.status(200).json({message:'updated the qunatity sucessfully',products:cart.products})

    }
    catch(err){
        return res.status(500).json({message:err.message})
    }

}

const removeFromCart = async (req, res) => {
    try {
        const userId = req.user.userId;
        const productId = req.params.productId;
        const selectedSize = Number(req.body.selectedSize);
        if (!productId || !selectedSize) {
            return res.status(400).json({
                message: 'Product ID and selected size are required'
            });
        }

        const cart = await cartModel.findOne({ userId });

        if (!cart) {
            return res.status(404).json({
                message: 'Cart not found'
            });
        }

        cart.products = cart.products.filter(
            (item) =>
                !(
                    item.productId.toString() === productId &&
                    Number(item.selectedSize) === selectedSize
                )
        );

        await cart.save();
        await cart.populate('products.productId');

        return res.status(200).json({
            message: 'Product removed successfully',
            products: cart.products
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

const clearCart=async (req,res)=>{
    try{
        const userId=req.user.userId
        const cart=await cartModel.findOne({userId:userId})
        if(!cart){
            return res.status(400).json({message:'No products in cart'})
        }
        cart.products.splice(0,cart.products.length)
        await cart.save()
        return res.status(200).json({message:'Cart Cleared Successfully',products:cart.products})

    }
    catch(err){
        return res.status(500).json({message:err.message})
    }


}

module.exports={addToCart,getCart,updateCartQuantity,removeFromCart,clearCart}