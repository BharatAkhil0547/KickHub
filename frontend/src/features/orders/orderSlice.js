import { createSlice } from "@reduxjs/toolkit";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { getOrderAPI,getOrderByIdAPI,AddOrderAPI,CancelOrderAPI } from "../../services/api/orderApi";

export const getOrders=createAsyncThunk(
    '/orders/get',
    async (_,{rejectWithValue})=>{
        try{
            const result =await getOrderAPI()
            return result.data
        }
        catch(err){
            return rejectWithValue(err.response?.data?.message||err.message)
        }

    }
)

export const getOrderById=createAsyncThunk(
    '/order/get',
    async (productId,{rejectWithValue})=>{
        try{
            const result =await getOrderByIdAPI(productId)
            return result.data
        }
        catch(err){
            return rejectWithValue(err.response?.data?.message||err.message)
        }
    }
)

export const addOrder=createAsyncThunk(
    '/orders/add',
    async (productData,{rejectWithValue})=>{
        try{
            const result=await AddOrderAPI(productData)
            return result.data
        }
        catch(err){
            return rejectWithValue(err.response?.data?.message||err.message)
        }
    }
)

export const cancelOrder=createAsyncThunk(
    '/orders/cancel',
    async (id,{rejectWithValue})=>{
        try{
            const result=await CancelOrderAPI(id)
            return result.data
        }
        catch(err){
            return rejectWithValue(err.response?.data?.message||err.message)
        }
    }
)

const orderSlice =createSlice({
    name:'orders',
    initialState:{
        orders:{
            products:[],
            product:null
        },
        loading:false,
        error:null
    },
    reducers:{},
    extraReducers:(builder)=>{
        // get orders
        builder
            .addCase(getOrders.pending,(state)=>{
                state.loading=true
                state.error=null
            })
            .addCase(getOrders.fulfilled,(state,action)=>{
                state.loading=false
                state.orders.products=action.payload.orders
                state.error=null
            })
            .addCase(getOrders.rejected,(state,action)=>{
                state.loading=false
                state.error=action.payload ||action.error.message
            })
        // get order details
        builder
            .addCase(getOrderById.pending,(state)=>{
                state.loading=true
                state.error=null
            })
            .addCase(getOrderById.fulfilled,(state,action)=>{
                state.loading=false
                state.orders.product=action.payload.order
                state.error=null
            })
            .addCase(getOrderById.rejected,(state,action)=>{
                state.loading=false
                state.error=action.payload
            })
        // add order or place order
        builder
            .addCase(addOrder.pending,(state)=>{
                state.loading=true
                state.error=null
            })
            .addCase(addOrder.fulfilled,(state,action)=>{
                state.loading=false
                state.orders.product=action.payload.order
                state.error=null
            })
            .addCase(addOrder.rejected,(state,action)=>{
                state.loading=false
                state.error=action.payload ||action.error.message
            })
        // cancel order
        builder
            .addCase(cancelOrder.pending,(state)=>{
                state.loading=true
                state.error=null
            })
            .addCase(cancelOrder.fulfilled,(state,action)=>{
                state.loading=false
                const updateOrder=action.payload.order
                state.orders.products=state.orders.products.map((order)=>order._id===updateOrder._id?updateOrder:order)
                if(state.orders.product?._id===updateOrder._id){
                    state.orders.product=updateOrder
                }
                state.error=null
            })
            .addCase(cancelOrder.rejected,(state,action)=>{
                state.loading=false
                state.error=action.payload
            })
    }
})

// export const {addOrder} =orderSlice.actions
export default orderSlice.reducer