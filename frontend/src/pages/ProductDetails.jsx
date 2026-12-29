import React,{use, useState} from 'react'
import { useParams } from 'react-router-dom'
import { FaRegHeart } from "react-icons/fa";
import { FaHeart } from "react-icons/fa";
import { GoArrowRight } from "react-icons/go";
import { LiaShuttleVanSolid } from "react-icons/lia";
import { FiTruck, FiShield, FiCreditCard } from "react-icons/fi";
import { PiSealCheck } from "react-icons/pi";
import { LuShieldCheck } from "react-icons/lu";
import { addWishlist,getWishlist,removeWishlist } from '../features/wishlist/wishlistSlice';
import { addCart } from '../features/cart/cartSlice';
import { useSelector,useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { useEffect } from 'react';
import { getProductsById } from '../features/products/productSlice';
import {toast} from 'sonner'

const ProductDetails = () => {
  const {id}=useParams()
  const navigate=useNavigate()
  const dispatch=useDispatch()

  const sneaker=useSelector(state=>state.products.selectedProduct)
  const LoggedIn=useSelector((state)=>state.Auth.isLoggedIn)
  console.log(sneaker)
  const cart=useSelector(state=>state.Cart.cart)
  // const isCart=cart.products.find((item)=>item.id===Number(id))
  // const sneaker=products.find(prod=>prod.id===Number(id))
  const [image,setImage]=useState(null)
  const [sizeSelect,setSizeSelect]=useState(0)
  const loading=useSelector((state)=>state.products.loading)
  const error=useSelector((state)=>state.products.error)
  useEffect(()=>{
    dispatch(getProductsById(id))
  },[dispatch,id])
  useEffect(()=>{
    if(sneaker){
      setImage(sneaker.image[0])
    }
  },[sneaker])
  


  const wishlist=useSelector(state=>state.wishList.wishlist)
  console.log(wishlist)
  const isWishlisted=sneaker?wishlist.some((item)=>item._id?.toString()===sneaker?._id?.toString()):false
  const handleWishlist=async ()=>{
    if(!LoggedIn){
      navigate('/login')
      toast.error('Please log in to continue.')
      return
      
    }
    try{
      if(isWishlisted){
        await dispatch(removeWishlist(sneaker._id)).unwrap()
      }
      else{
        await dispatch(addWishlist({productId:sneaker._id})).unwrap()

      }

    }
    catch(err){
      toast.error(err||"Wishlist operation failed")

    }
    finally{
      await dispatch(getWishlist()).unwrap()
    }

  }
  const handleCart=async ()=>{
    if(!LoggedIn){
      navigate('/login')
      toast.error('Please log in to continue.')
      return
    }
    try{
      await dispatch(addCart({productId:sneaker._id,selectedSize:sizeSelect})).unwrap()
      toast.success("Added to your cart")
    }
    catch(err){
      console.log(err)
      toast.error('Added Operation failed'||err)
    }
  }
  if (loading) {
  return <p className="p-10">Loading product...</p>
  }

  if (error) {
    return <p className="p-10">Error: {error}</p>
  }

  if (!sneaker) {
    return <p className="p-10">Product not found</p>
  }
  return (
    <div className='min-h-screen'>
      {/* images and products section */}
      <div className='max-w-7xl mx-auto px-5 py-10'>
        {/* breadcrumb */}
        <p className='text-sm text-gray-500 mb-8'>
          Home <span className='mx-2'>/</span>Sneakers<span className='mx-2'>/</span><span className='text-black'>{sneaker?.name}</span>
        </p>
        {/* product images */}
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16'>

          <div className='space-y-4'>
          <div className='relative bg-[#B69A80]/20 roundedx-3xl p-6 md:p-10'>
            <span className='uppercase absolute top-5 left-5 bg-black text-white text-xs tracking-widest px-4 py-2 rounded-full'>premium pack</span>
            {/* <span className='uppercase absolute top-5 right-5 w-11 h-11 rounded-full bg-white shadow-sm flex items-center justify-center'><FaRegHeart className='text-lg'/></span> */}

            <img src={image} alt="" className='w-full h-full mix-blend-multiply object-contain hover:scale-105 transition duration-500'/>
          </div>
          {/* sneaker images */}
          <div className='grid grid-cols-4 gap-3'>
            {
              sneaker.image.map((img,ind)=>(
                <div key={ind} onClick={()=>setImage(img)} className='rounded-xl p-2 border border-transparent cursor-pointer'>
                  <img src={img}  alt="" className='w-full object-contain aspect-square ' />
                </div>
              ))
            }

          </div>

        </div>
        {/* product information */}
        <div className='flex flex-col gap-6 lg:py-3'>
          <div>
            <p className='text-sm uppercase tracking-[0.25em]'>kickhub exclusive</p>
            <h1 className='text-3xl md:text-4xl xl:text-5xl font-bold leading-tight tracking-tight'>{sneaker.name}</h1>
          
            {/* rating */}
            <div className='flex items-center gap-3 mt-4'>
              <div className='flex gap-1 text-lg'>
                {
                  Array(Math.trunc(sneaker.rating)).fill(0).map((_,ind)=>(
                    <span key={ind}>⭐</span>
                  ))
                }
              </div>
              <span className='text-sm text-gray-500'>{sneaker.rating}/5 Rating</span>

            </div>

          </div>
          {/* price */}
          <div className='flex items-center gap-4 border-y border-gray-300 py-5'>
            <span className='text-3xl font-bold'>{sneaker.price}$</span>
            <span className='text-lg text-gray-400 line-through'>{sneaker.originalPrice}$</span>
            

          </div>
          {/* description */}
          <div>
            <h2 className='font-semibold text-lg mb-3'>Product Description</h2>
            <p className='text-gray-600 leading-7 text-sm md:text-base'>{sneaker.description}</p>
          </div>
          {/* color */}
          <div className='space-y-3'>
            <p className='font-semibold'>
              Color: <span className='font-normal'>{sneaker.color}</span>
            </p>
            <div style={{background:sneaker.color}} className='w-9 h-9 rounded-full border-2 border-white ring-1 ring-gray-300'>

            </div>
            {/* sizes */}
            <div className='space-y-3'>
              <div className='flex justify-between items-center'>
                <h2 className='font-semibold'>Select Size</h2>
                <span className='text-sm underline text-gray-500'>Size Guide</span>

              </div>
              <div className='grid grid-cols-4 sm:grid-cols-5 gap-2'>
                {
                  sneaker.sizes.map((size,ind)=>(
                    <div
                    key={ind}
                    onClick={()=>setSizeSelect(size)}
                    className={`${sizeSelect===size?'bg-black text-white': 'bg-white text-black'} py-3 text-center border border-gray-200
                               rounded-xl text-sm font-medium
                               hover:bg-black hover:text-white
                               hover:border-black transition duration-200
                               cursor-pointer`}
                  >
                    {size}
                  </div>
                  ))
                }

              </div>

            </div>
            {/* button */}
            <div className='flex flex-col sm:flex-row gap-3 pt-2'>
              {/* <button onClick={handleCart} className='flex-1 py-4 bg-black text-white font-semibold rounded-xl hover:bg-neutral-800 transition flex items-center justify-center gap-2 cursor-pointer'>Add to Cart <GoArrowRight /></button> */}
              
              <button onClick={handleCart} disabled={sizeSelect===0} className='flex-1 py-4 bg-black text-white font-semibold rounded-xl hover:bg-neutral-800 transition flex items-center justify-center gap-2 cursor-pointer disabled:cursor-not-allowed'>Add to Cart <GoArrowRight /></button> 
              
              <button onClick={handleWishlist} className={`flex-1 py-4 font-semibold rounded-xl border flex items-center justify-center gap-2 ${isWishlisted? 'bg-[#B69A80] text-white border-[#B69A80]':'border-gray-300 hover:bg-[#B69A80] hover:text-white'}`}>{isWishlisted?<FaHeart/>:<FaRegHeart />}{isWishlisted?'Wishlisted':'Wishlist'}</button>
            </div>

          </div>
        </div>


        </div>
        

      </div>
      {/* delivery information */}
      <div className='max-w-7xl mx-auto px-5 py-10'>
        <div className='grid grid-cols-4 gap-4'>
          {/* fast delivery  */}
          <div className='flex items-center justify-center gap-4 py-4 bg-white border border-gray-300 rounded-xl'>
            <LiaShuttleVanSolid className='w-6 h-6'/>
            <div>
              <p className='font-semibold text-black'>Free Shipping</p>
              <p className='text-gray-500'>On all orders over 75$</p>

            </div>
          </div>
          {/* returns */}
          <div className='flex items-center justify-center gap-4 py-4 bg-white border border-gray-300 rounded-xl'>
            <LuShieldCheck className='w-6 h-6'/>
            <div>
              <p className='font-semibold text-black'>Easy Returns</p>
              <p className='text-gray-500'>within 7 days</p>

            </div>
          </div>
          {/* original */}
          <div className='flex items-center justify-center gap-4 py-4 bg-white border border-gray-300 rounded-xl'>
            <PiSealCheck className='w-6 h-6'/>
            <div>
              <p className='font-semibold text-black'>100% Original</p>
              <p className='text-gray-500'>Authentic products</p>

            </div>
          </div>
          {/* payments */}
          <div className='flex items-center justify-center gap-4 py-4 bg-white border border-gray-300 rounded-xl'>
            <FiCreditCard className='w-6 h-6'/>
            <div>
              <p className='font-semibold text-black'>Secure Payments</p>
              <p className='text-gray-500'>100% safe checkout</p>

            </div>
          </div>

        </div>

      </div>

      
    </div>
  )
}

export default ProductDetails

