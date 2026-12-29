import api from '../api'

export const signupAPI=(userData)=>{
    return api.post('/signup',userData)
}

export const loginAPI=(userData)=>{
    return api.post("/login",userData)
}

export const updateProfileAPI=(userData)=>{
    return api.post('/profile',userData)
}