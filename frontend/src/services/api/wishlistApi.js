
import api from "../api";

// Get wishlist
export const getWishlistAPI = () => {
    return api.get('/wishlist')
}

// Add product to wishlist
export const addWishlistAPI = (productData) => {
    return api.post('/wishlist', productData)
}

// Remove product from wishlist
export const deleteWishlistAPI = (productId) => {
    return api.delete(`/wishlist/${productId}`)
}

// Clear wishlist
export const clearWishlistAPI = () => {
    return api.delete('/wishlist')
}
