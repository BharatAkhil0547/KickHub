import {createSlice} from '@reduxjs/toolkit'
import { createAsyncThunk } from '@reduxjs/toolkit'
import sneakers from '../../assets/data'
import { getData,getDataById } from '../../services/api/productApi'

export const getProducts=createAsyncThunk(
    '/products',
    async (filter,{rejectWithValue})=>{
        try{
            console.log("get params",filter)
            const result=await getData(filter)
            return result.data
        }
        catch(err){
            return rejectWithValue(err.response?.data?.message ||err.message)
        }
    }
)

export const getProductsById=createAsyncThunk(
    '/products/id',
    async (id,{rejectWithValue})=>{
        try{
            const result=await getDataById(id)
            return result.data.product

        }
        catch(err){
            return rejectWithValue(err.response?.data?.message || err.message)
        }
    }
)

const productSlice=createSlice({
    name:'products',
    initialState:{
        items:[],
        selectedProduct:null,
        loading:false,
        error:null,
    },
    reducers:{},
    extraReducers:(builder)=>{
        builder
            // get all products
            .addCase(getProducts.pending,(state)=>{
                state.loading=true
                state.error=null
            })
            .addCase(getProducts.fulfilled,(state,action)=>{
                state.loading=false
                state.items=action.payload.products
            })
            .addCase(getProducts.rejected,(state,action)=>{
                state.loading=false
                state.error=action.payload
            })

        builder
            // get product details
            .addCase(getProductsById.pending,(state)=>{
                state.loading=true
                state.error=null
                state.selectedProduct=null
            })
            .addCase(getProductsById.fulfilled,(state,action)=>{
                state.loading=false
                state.selectedProduct=action.payload
                state.error=null
            })
            .addCase(getProductsById.rejected,(state,action)=>{
                state.loading=false
                state.error=action.payload
            })

    }
})

export default productSlice.reducer