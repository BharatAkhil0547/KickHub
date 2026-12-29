import {createSlice} from '@reduxjs/toolkit'
import { createAsyncThunk } from '@reduxjs/toolkit'
import { getWishlistAPI,addWishlistAPI,deleteWishlistAPI,clearWishlistAPI } from '../../services/api/wishlistApi'

export const getWishlist=createAsyncThunk(
    '/wishlist/get',
    async (_,{rejectWithValue})=>{
        try{
            const result=await getWishlistAPI()
            return result.data
        }
        catch(err){
            return rejectWithValue(err.response?.data?.message||err.message)
        }
    }
)
export const addWishlist=createAsyncThunk(
    '/wishlist/add',
    async (productData,{rejectWithValue})=>{
        try{
            const result=await addWishlistAPI(productData)
            return result.data
        }
        catch(err){
            return rejectWithValue(err.response?.data?.message||err.message)
        }
    }
)

export const removeWishlist=createAsyncThunk(
    '/wishlist/delete',
    async (productId,{rejectWithValue})=>{
        try{
            const result=await deleteWishlistAPI(productId)
            console.log("remove",result.data)
            return result.data.products
        }
        catch(err){
            return rejectWithValue(err.response?.data?.message ||err.message)
        }
    }
)
export const clearWishlist=createAsyncThunk(
    '/wishlist/clear',
    async (_,{rejectWithValue})=>{
        try{
            const result=await clearWishlistAPI()
            return result.data
        }
        catch(err){
            return rejectWithValue(err.response?.data?.message|| err.message)
        }
    }
)

const wishlistSlice=createSlice({
    name:'wishlist',
    initialState:{
        wishlist:[],
        loading: false,
        error: null
        
    },
    reducers:{
        // addWishlist:(state,action)=>{
        //     const sneaker=action.payload
        //     const exists=state.wishlist.find((item)=>item.id===sneaker.id)
        //     if(!exists){
        //         state.wishlist.push(sneaker)
        //         localStorage.setItem('wishlist',JSON.stringify(state.wishlist))
        //     }
        // },
        // removeWishlist:(state,action)=>{
        //     state.wishlist= state.wishlist.filter((item)=>item.id!==action.payload.id)
        //     localStorage.setItem('wishlist',JSON.stringify(state.wishlist))


        // },
        // clearWishlist:(state)=>{
        //     state.wishlist=[]
        //     localStorage.setItem('wishlist',JSON.stringify([]))

        // }
    },
    // extraReducers:(builder)=>{
    //     builder
    //         .addCase(getWishlist.fulfilled,(state,action)=>{
    //             state.wishlist=action.payload.products
    //         })
            
    //        .addCase(addWishlist.fulfilled,(state,action)=>{
    //         state.wishlist=action.payload.products
    //        })
    //        .addCase(removeWishlist.fulfilled,(state,action)=>{
    //         state.wishlist=action.payload.products
    //        })
    //        .addCase(clearWishlist.fulfilled,(state)=>{
    //         state.wishlist=[]
    //        })
           
    // }
    extraReducers: (builder) => {
        builder

            // Get wishlist
            .addCase(getWishlist.pending, (state) => {
                state.loading = true
                state.error = null
            })

            .addCase(getWishlist.fulfilled, (state, action) => {
                state.loading = false
                state.wishlist = action.payload.products || []
            })

            .addCase(getWishlist.rejected, (state, action) => {
                state.loading = false
                state.error = action.payload
            })


            // Add wishlist
            .addCase(addWishlist.pending, (state) => {
                state.loading=true
                state.error = null
            })

            .addCase(addWishlist.fulfilled, (state,action) => {
                // Fetch updated wishlist after adding
                state.loading=false
                state.wishlist=action.payload.products||[]
                state.error=null
            })

            .addCase(addWishlist.rejected, (state, action) => {
                state.loading=false
                state.error = action.payload || action.error.message || 'Failed to add wishlist item'
            })


            // Remove wishlist
            .addCase(removeWishlist.pending,(state,action)=>{
                state.loading=true
                state.error=null
            })
            .addCase(removeWishlist.fulfilled, (state, action) => {
                state.loading=false
                state.wishlist = action.payload.products
                state.error=null
            })

            .addCase(removeWishlist.rejected, (state, action) => {
                state.loading=false
                state.error = action.payload || action.error.message || 'Failed to remove wishlist' 
            })


            // Clear wishlist
            .addCase(clearWishlist.pending,(state)=>{
                state.loading=true
                state.error=null
            })
            .addCase(clearWishlist.fulfilled, (state) => {
                state.loading=false
                state.wishlist = []
                state.error=null
            })

            .addCase(clearWishlist.rejected, (state, action) => {
                state.loading=false
                state.error = action.payload || action.error.message || 'Failed to clear wishlist'
                
            })
    }
}
)
// export const {addWishlist,removeWishlist,clearWishlist}=wishlistSlice.actions
export default wishlistSlice.reducer

