import React from 'react'
import hero from '../assets/hero.png'
import { FaArrowRight } from "react-icons/fa6";
import Offercard from '../components/Offercard';
import UpdateCard from '../components/UpdateCard';
import ProductsHome from '../components/ProductsHome';
import BrandsSection from '../components/BrandsSection';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { useEffect } from 'react';
import { getProducts } from '../features/products/productSlice';
import { getWishlist } from '../features/wishlist/wishlistSlice';

const Home = () => {
    const dispatch=useDispatch()
    useEffect(()=>{
        dispatch(getProducts())
        const token=localStorage.getItem('token')
        if(token){
            dispatch(getWishlist())
            
        }
    },[])

  return (
    <>
    <div className='relative min-h-screen w-full'>
        <div className='absolute inset-0 z-10 flex flex-col gap-5 items-start justify-center px-2 sm:px-8 md:px-16'>
            <p className='uppercase tracking-[0.25em] text-md text-[#B69A80]'>Premium sneakers</p>
            <div>
                <p className='text-7xl font-bold text-[#FFFFFF]'>Step Into</p>
                <p className='text-7xl font-bold text-[#FFFFFF]'>Your <span className='text-[#B69A80]'>Style</span></p>
            </div>
            <div>
                <p className='text-xl text-[#F5F1EB]'>Premium sneakers for every story.</p>
                <p className='text-xl text-[#F5F1EB]'>Discover exclusive collections and the latest drops at KickHub</p>
            </div>
            <div className='flex gap-3'>
                <Link to="/Shop" className='text-white text-lg font-semibold px-6 py-4 bg-[#B69A80] rounded-xl flex items-center justify-center md:gap-2'>Show now <span><FaArrowRight /></span></Link>
                <a href="#trendy" className='text-white text-lg font-semibold px-6 py-4 border-2 border-[#B69A80] rounded-xl hover:bg-[#B69A80]'>Explore Collections</a>

            </div>
        </div>
        <img src={hero} alt="" className='absolute z-0 w-full min-h-screen'/>
        <div className='absolute inset-0 bg-black/40'/>
      
    </div>
    <ProductsHome ID="trendy" title='Trending Sneakers' description='Featured products' productState='start'/>
    <Offercard/>
    <BrandsSection title='Shop Your Favourite Brands' description='top brands'/>
    <ProductsHome ID="newarrivals" title='Fresh Drops' description='new arrivals' productState='last'/>
    <UpdateCard/>
    </>
  )
}

export default Home
