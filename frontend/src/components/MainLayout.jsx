import React,{useEffect} from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { Outlet } from 'react-router-dom'
import {getCart} from '../features/cart/cartSlice'
import { useDispatch, useSelector } from 'react-redux'
import { getWishlist } from '../features/wishlist/wishlistSlice'
import { getOrders } from '../features/orders/orderSlice'
import { getProducts } from '../features/products/productSlice'
const MainLayout = () => {
  const dispatch=useDispatch()
  const isLoggedIn=useSelector(state=>state.Auth.isLoggedIn)
  useEffect(()=>{
    if(isLoggedIn){
      dispatch(getProducts())
      dispatch(getCart())
      dispatch(getWishlist())
      dispatch(getOrders())
    }
  },[dispatch,isLoggedIn])
  return (
    <>
    <Navbar/>
    <Outlet/>
    <Footer/>
    </>
  )
}

export default MainLayout
