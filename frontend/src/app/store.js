import { configureStore } from "@reduxjs/toolkit";
import productReducer from '../features/products/productSlice'
import wishlistReducer from '../features/wishlist/wishlistSlice'
import cartSlice from '../features/cart/cartSlice'
import authSlice from "../features/auth/authSlice";
import orderSlice from '../features/orders/orderSlice'
export const store =configureStore({
    reducer:{
        products:productReducer,
        wishList:wishlistReducer,
        Cart:cartSlice,
        Auth:authSlice,
        order:orderSlice,
    }
})