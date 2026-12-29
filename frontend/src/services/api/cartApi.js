import api from "../api";

export const getCartAPI=()=>{
    return api.get('/cart')
}
export const AddCartAPI=(productData)=>{
    return api.post('/cart',productData)
}

export const UpdateCartAPI=(productData,id)=>{
    return api.patch(`/cart/${id}`,productData)
}

export const deleteProductFromCartAPI=({productId,selectedSize})=>{
    return api.delete(`/cart/${productId}`, {data:{
        selectedSize
    }})
}
export const clearCartAPI=()=>{
    return api.delete('/cart')
}
