import axios from 'axios'

// creating axiosInstance

const api=axios.create({
    baseURL:import.meta.env.VITE_API_URL,
    headers:{
        'Content-Type':'application/json'
    }
})

// api request interceptors
api.interceptors.request.use((req)=>{
    const token=localStorage.getItem('token')
    if(token){
        req.headers.Authorization=`Bearer ${token}`
    }
    return req
})

export default api