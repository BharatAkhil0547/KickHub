import {createSlice} from '@reduxjs/toolkit'
import { createAsyncThunk } from '@reduxjs/toolkit'
import { signupAPI,loginAPI,updateProfileAPI } from '../../services/api/authApi'

// signup user
export const signupUser=createAsyncThunk(
    'signup',
    async (userData,{rejectWithValue})=>{
        try{
            const response=await signupAPI(userData)
            return response.data

        }
        catch(err){
            return rejectWithValue(err.response?.data?.message||err.message)
        }
    }
)

// login user
export const loginUser=createAsyncThunk(
    '/login',
    async (userData,{rejectWithValue})=>{
        try{
            const response=await loginAPI(userData)
            const data=response.data
            const token=data.token
            if(!token){
                return rejectWithValue('Token not received from backend')
            }
            const user=data.user
            localStorage.setItem('token',token)
            localStorage.setItem('user',JSON.stringify(user))
            return {
                token,
                user,
                message:data.message
            }

        }
        catch(err){
            return rejectWithValue(err.response?.data?.message||err.message)
        }
    }
)

// update profile
export const updateProfileUser=createAsyncThunk(
    '/updateprofile',
    async (userData,{rejectWithValue})=>{
        try{
            const response=await updateProfileAPI(userData)
            const updateUser=response.data.user || response.data.updateUser ||response.data
            console.log(updateUser)

            localStorage.setItem('user',JSON.stringify(updateUser))
            return {
                user:updateUser,
                message:response.data.message
            }
            console.log(localStorage.getItem('user'))
        }
        catch(err){
            return rejectWithValue(err.response?.data?.message||err.message)

        }
    }
)

const authSlice=createSlice({

    name:'auth',
    initialState:{
        user:JSON.parse(localStorage.getItem('user'))|| null,
        token:localStorage.getItem('token')||null,
        isLoggedIn:Boolean(localStorage.getItem('token')),
        loading:false,
        error:null,
        successMessage:null

    },
    reducers:{
        // signup:(state,action)=>{
        //     const exist=state.user.find((item)=>item.email===action.payload.email)
        //     if(!exist){
        //         state.users.push(action.payload)
        //         localStorage.setItem('users',JSON.stringify(state.users))
        //     }
            
        // },
        // login:(state,action)=>{
        //     const exist=state.users.find((item)=>item.email===action.payload.email && item.password===action.payload.password)
        //     if(exist){
        //         state.user={
        //             name:exist.name,
        //             email:exist.email
        //         }
        //         state.isLoggedIn=true
        //         localStorage.setItem('user',JSON.stringify(state.user))
        //     }
        // },
        logout:(state,action)=>{
            state.user=null
            state.token=null
            state.isLoggedIn=false
            localStorage.removeItem('user')
            localStorage.removeItem('token')
        },
        clearAuthMessage:(state)=>{
            state.error=null
            state.successMessage=null
        }
    },
    extraReducers:(builder)=>{
        // signup
        builder
            .addCase(signupUser.pending,(state)=>{
                state.loading=true,
                state.error=null,
                state.successMessage=null
            })
            .addCase(signupUser.fulfilled,(state,action)=>{
                state.loading=false
                state.successMessage=action.payload.message||"Signup Successfull"
            })
            .addCase(signupUser.rejected,(state,action)=>{
                state.loading=false
                state.error=action.payload
            })
        // login
        builder
            .addCase(loginUser.pending,(state)=>{
                state.loading=true
                state.error=null
                state.successMessage=null
            })
            .addCase(loginUser.fulfilled,(state,action)=>{
                state.loading=false
                state.user=action.payload.user
                state.token=action.payload.token
                state.isLoggedIn=true
                state.error=null
                state.successMessage=action.payload.message||"Login Successful"
            })
            .addCase(loginUser.rejected,(state,action)=>{
                state.loading=false
                state.error=action.payload
            })
        builder
            .addCase(updateProfileUser.pending,(state)=>{
                state.loading=true
                state.error=null
                state.successMessage=null
            })
            .addCase(updateProfileUser.fulfilled,(state,action)=>{
                state.loading=false
                state.user=action.payload.user
                state.successMessage=action.payload.message||"Profile Updated Sucessful"
            })
            .addCase(updateProfileUser.rejected,(state,action)=>{
                state.loading=false
                state.error=action.payload.message
                
            })

    }
})
export const {logout,clearAuthMessage}=authSlice.actions
export default authSlice.reducer