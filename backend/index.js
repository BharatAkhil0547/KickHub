
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

const { connectDB } = require('./config/db');

const { userRouter } = require('./routes/authRoutes');
const { productRouter } = require('./routes/productRoutes');
const { wishlistRouter } = require('./routes/wishlistRoutes');
const { cartRouter } = require('./routes/cartRoutes');
const { orderRouter } = require('./routes/orderRoutes');

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Connect to MongoDB before handling requests
app.use(async (req, res, next) => {
    try {
        await connectDB();
        next();
    } catch (error) {
        console.error('Database connection failed:', error.message);

        res.status(500).json({
            message: 'Database connection failed',
            error: error.message
        });
    }
});

// Test route
app.get('/', (req, res) => {
    res.json({
        message: 'KickHub backend is running!'
    });
});

// API routes
app.use('/', userRouter);
app.use('/', productRouter);
app.use('/', wishlistRouter);
app.use('/', cartRouter);
app.use('/', orderRouter);

// Export app for Vercel
module.exports = app;
