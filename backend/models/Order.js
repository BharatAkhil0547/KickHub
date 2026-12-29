
const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },

    products: [{
        productId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Product',
            required: true
        },

        name: {
            type: String,
            required: true
        },

        image: {
            type: String
        },

        quantity: {
            type: Number,
            default: 1,
            min: 1,
            required: true
        },

        selectedSize: {
            type: Number,
            required: true
        },

        price: {
            type: Number,
            required: true,
            min: 0
        }
    }],

    totalQuantity: {
        type: Number,
        required: true,
        min: 1
    },

    totalPrice: {
        type: Number,
        required: true,
        min: 0
    },

    paymentMethod: {
        type: String,
        enum: ['Stripe', 'UPI', 'COD'],
        required: true
    },

    paymentStatus: {
        type: String,
        enum: ['Pending', 'Paid', 'Failed', 'Refunded'],
        default: 'Pending'
    },

    orderStatus: {
        type: String,
        enum: ['Processing', 'Shipped', 'Delivered', 'Cancelled'],
        default: 'Processing'
    },

    shippingAddress: {
        fullName: {
            type: String,
            required: true
        },

        phone: {
            type: String,
            required: true
        },

        address: {
            type: String,
            required: true
        },
        email:{
            type:String,
            required:true
        },

        city: {
            type: String,
            required: true
        },

        state: {
            type: String,
            required: true
        },

        pincode: {
            type: String,
            required: true
        },

        country: {
            type: String,
            required: true,
            default: 'India'
        }
    }

}, { timestamps: true });


const orderModel = mongoose.model('Order', orderSchema);

module.exports = { orderModel };
