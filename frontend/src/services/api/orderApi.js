import api from "../api";

export const getOrderAPI=()=>{
    return api.get('/orders')
}

export const getOrderByIdAPI=(id)=>{
    return api.get(`/orders/${id}`)
}

export const AddOrderAPI=(productData)=>{
    return api.post('/orders',productData)
}

export const CancelOrderAPI=(id)=>{
    return api.patch(`/orders/${id}/cancel`)
}