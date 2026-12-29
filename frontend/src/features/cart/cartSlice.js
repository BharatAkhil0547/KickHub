
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

import {
    getCartAPI,
    AddCartAPI,
    UpdateCartAPI,
    deleteProductFromCartAPI,
    clearCartAPI
} from "../../services/api/cartApi";

// GET CART
export const getCart = createAsyncThunk(
    "/cart/get",
    async (_, { rejectWithValue }) => {
        try {
            const result = await getCartAPI();

            // Backend GET returns { message, products }
            return result.data;
        } catch (err) {
            return rejectWithValue(
                err.response?.data?.message || err.message
            );
        }
    }
);

// ADD TO CART
export const addCart = createAsyncThunk(
    "/cart/add",
    async (productData, { rejectWithValue }) => {
        try {
            const result = await AddCartAPI(productData);

            // Backend ADD returns { message, cart }
            return result.data.cart;
        } catch (err) {
            return rejectWithValue(
                err.response?.data?.message || err.message
            );
        }
    }
);

// UPDATE CART QUANTITY
export const updateCart = createAsyncThunk(
    "/cart/update",
    async (productData, { rejectWithValue }) => {
        try {
            const result = await UpdateCartAPI(productData,productData.productId);

            // Backend returns { message, products }
            return result.data.products;
        } catch (err) {
            return rejectWithValue(
                err.response?.data?.message || err.message
            );
        }
    }
);

// REMOVE PRODUCT FROM CART
export const removeCart = createAsyncThunk(
    "/cart/remove",
    async ({ productId, selectedSize }, { rejectWithValue }) => {
        try {
            const result = await deleteProductFromCartAPI({
                productId,
                selectedSize
            });

            return result.data.products;
        } catch (err) {
            return rejectWithValue(
                err.response?.data?.message || err.message
            );
        }
    }
);

// CLEAR CART
export const clearCart = createAsyncThunk(
    "/cart/clear",
    async (_, { rejectWithValue }) => {
        try {
            const result = await clearCartAPI();

            return result.data.products;
        } catch (err) {
            return rejectWithValue(
                err.response?.data?.message || err.message
            );
        }
    }
);

const cartSlice = createSlice({
    name: "cart",

    initialState: {
        cart: {
            products: []
        },
        loading: false,
        error: null
    },

    reducers: {
        increaseQty: (state, action) => {
            const item = state.cart.products.find(
                (item) => item._id === action.payload._id
            );

            if (item) {
                item.quantity += 1;
            }
        },

        decreaseQty: (state, action) => {
            const item = state.cart.products.find(
                (item) => item._id === action.payload._id
            );

            if (item && item.quantity > 1) {
                item.quantity -= 1;
            }
        }
    },

    extraReducers: (builder) => {
        builder

            // GET CART
            .addCase(getCart.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            .addCase(getCart.fulfilled, (state, action) => {
                state.loading = false;

                // GET returns { message, products }
                state.cart = {
                    products: action.payload.products || []
                };

                state.error = null;
            })

            .addCase(getCart.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // ADD TO CART
            .addCase(addCart.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            .addCase(addCart.fulfilled, (state, action) => {
                state.loading = false;

                // ADD returns the cart document
                state.cart = action.payload;

                state.error = null;
            })

            .addCase(addCart.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // UPDATE QUANTITY
            .addCase(updateCart.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            .addCase(updateCart.fulfilled, (state, action) => {
                state.loading = false;

                state.cart.products = action.payload;

                state.error = null;
            })

            .addCase(updateCart.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // REMOVE PRODUCT
            .addCase(removeCart.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            .addCase(removeCart.fulfilled, (state, action) => {
                state.loading = false;

                state.cart.products = action.payload;

                state.error = null;
            })

            .addCase(removeCart.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // CLEAR CART
            .addCase(clearCart.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            .addCase(clearCart.fulfilled, (state, action) => {
                state.loading = false;

                state.cart.products = action.payload;

                state.error = null;
            })

            .addCase(clearCart.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    }
});

export const {
    increaseQty,
    decreaseQty
} = cartSlice.actions;

export default cartSlice.reducer;
