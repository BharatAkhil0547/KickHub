import api from "../api";


export const getData= (filter)=>{
    return api.get('/products',{
        params:filter,
        paramsSerializer: { indexes: null }
    })
    
}

export const getDataById= (id)=>{
    return api.get(`/products/${id}`)

}

