
const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true,
        trim: true
    },

    image: [{
        type: String
    }],

    color: {
        type: String,
        required: true
    },

    sizes: [{
        type: Number
    }],

    silhouette: {
        type: String,
        required: true
    },

    description: {
        type: String,
        required: true
    },

    price: {
        type: Number,
        required: true
    },

    gender: [{
        type: String
    }],

    released: {
        type: String
    },

    brand: {
        type: String,
        required: true
    },

    category: {
        type: String,
        required: true
    },

    stock: {
        type: Number,
        default: 0
    },

    rating: {
        type: Number,
        default: 0
    },

    reviewCount: {
        type: Number,
        default: 0
    },

    originalPrice: {
        type: Number
    },

    id: {
        type: Number,
        unique: true
    },
    createdAt:{
        type:String
    },
    updatedAt:{
        type:String
    },

}, { timestamps: true });

const productModel = mongoose.model('Product', productSchema);

module.exports = {productModel};