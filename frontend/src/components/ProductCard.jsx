import React from 'react';
import { FaRegHeart,FaHeart,FaStar } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { useSelector,useDispatch } from 'react-redux';
import { addWishlist,getWishlist,removeWishlist } from '../features/wishlist/wishlistSlice';
import { addCart } from '../features/cart/cartSlice';
import {toast} from 'sonner'
import { useState } from 'react';
import Loading from '../components/Loading'

const ProductCard = ({ sneaker }) => {
  
  const wishlist=useSelector((state)=>state.wishList.wishlist)
  const loggedIn=useSelector((state)=>state.Auth.isLoggedIn)
  console.log(wishlist)
  const dispatch=useDispatch()
  const navigate=useNavigate()
  const [selectedSize,setSelectedSize]=useState(sneaker.sizes[0])

  const isWishlisted=wishlist.find((item)=>item._id===sneaker._id)
  const loading=useSelector((state)=>state.wishList.loading)
  const handleWishlist=async (e)=>{
    e.stopPropagation()
    if(!loggedIn){
        navigate('/login')
        toast.error('Please log in to continue.')
        return
      }
    try{
      
      if(isWishlisted){
        await dispatch(removeWishlist(sneaker._id)).unwrap()
        
        toast.success("Removed from your wishlist")
      }
      else{
        await dispatch(addWishlist({productId:sneaker._id})).unwrap()
        toast.success('Saved to your wishlist')
      }
      await dispatch(getWishlist()).unwrap()

    }
    catch(err){
      console.log(err.message)
      toast.error(err?.message||"wishlist operation failed")

    }
    

  }
  const handleCart=async (e)=>{
    e.stopPropagation()
    if(!selectedSize){
      toast.error("please select the size")
      return
    }
    if(!loggedIn){
      navigate('/login')
      toast.error("Please log in to continue.")
      return
    }
    try{
      await dispatch(addCart({productId:sneaker._id,selectedSize:selectedSize})).unwrap()
      toast.success("Added to Cart")
    }
    catch(err){
      console.log(err.message)
      toast.error("Add Cart operation failed")

    }
  if(loading){
    return <Loading/>
  }
  }
  return (
    <div onClick={()=>navigate(`/product/${sneaker._id}`)} className="flex flex-col w-full h-full min-w-[300px] rounded-xl overflow-hidden shadow-lg cursor-pointer">
      {/* Product Image */}
      <div className="relative rounded-xl">
        <button type='button' onClick={handleWishlist} aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'} className='absolute top-3 right-3 z-10 rounded-full bg-white p-2'>
          {isWishlisted?
        (
          <FaHeart className='w-4 h-4 text-red-500'/>
        ):
        (
          <FaRegHeart className='w-4 h-4 '/>
        )
      }</button>
        {/* <FaRegHeart onClick={handleWishlist}  className="absolute top-3 right-3 w-5 h-5 cursor-pointer z-10" /> */}

        <img
          src={sneaker.image[0]}
          alt={sneaker.name}
          className="w-full h-[150px] object-contain bg-[#B69A80]/50"
        />
      </div>

      {/* Product Details */}
      <div className="flex min-h-0 flex-col flex-1 justify-between gap-2 py-2 px-3">
        <p className='text-sm text-[#B69A80]/95'>{sneaker.silhouette}</p>

      {/* Product Name: reserve equal space for every name */}
      
        <p className="line-clamp-2 min-h-[40px] font-semibold text-md leading-5">
        {sneaker.name}
        </p>
        
      
      

      {/* Rating */}
      <div className="flex items-center gap-2 text-sm">
          <div className="flex items-center gap-0.5 text-amber-400">
            {Array.from({
              length: Math.min(
                5,
                Math.max(0, Math.trunc(sneaker.rating || 0))
              ),
            }).map((_, index) => (
              <FaStar key={index} className="h-3.5 w-3.5" />
            ))}
          </div>

          <span className="font-semibold text-gray-700">
            {sneaker.rating ?? 0}
          </span>

          <span className="text-gray-400">
            ({sneaker.reviewCount ?? 0} reviews)
          </span>
        </div>
      {/* Price */}
      <div className='flex items-center justify-between gap-2 border-t border-gray-300 pt-3 mt-2'>
        <div className='flex items-center gap-2'>
          <p className="font-medium">${sneaker.price}</p>
          <p className='text-[13px] text-gray-400 line-through'>${sneaker.originalPrice}</p>
        </div>
        <p className='uppercase text-[10px] font-bold tracking-wider text-emerald-600'>In style</p>
      </div>

      {/* Button */}
      <button onClick={handleCart} className="bg-black text-white py-2 rounded-xl transition-colors font-semibold w-full cursor-pointer">
        Add to Cart
      </button>

    </div>
    </div>
  );
};

export default ProductCard;

