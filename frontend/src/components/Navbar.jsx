import React, { useState } from 'react'
import { IoCartOutline } from "react-icons/io5";
import { MdOutlinePersonOutline } from "react-icons/md";
import { TfiAlignJustify } from "react-icons/tfi";
import { IoIosCloseCircleOutline } from "react-icons/io";
import { GiSelfLove } from "react-icons/gi";
import { logout } from '../features/auth/authSlice';
import {Link,useNavigate} from 'react-router-dom'
import {useSelector,useDispatch} from 'react-redux'
import { useLocation } from 'react-router-dom';
const Navbar = () => {
    const location=useLocation()
    const currentPath=location.pathname+location.search
    const [open,setOpen]=useState(false)
    const navigate=useNavigate()
    const isLoggedIn=useSelector((state)=>state.Auth.isLoggedIn)
    const dispatch=useDispatch()
    const handleLogout=()=>{
        dispatch(logout())
        navigate('/login')
        
        
    }
    const cart=useSelector(state=>state.Cart.cart)
    const cartProducts=cart.products||[]
    const totalProducts=cartProducts.reduce((sum,item)=>sum+item.quantity,0)
    console.log(totalProducts)
  return (
    <div className='flex items-center justify-between py-4 px-2 sm:px-8 md:px-16  bg-[#111111]'>
        
            <Link to='/'><p className='text-4xl'>
            <span className='text-[#FFFFFF]'>Kick</span>
            <span className='text-[#B69A80]'>Hub</span>
            </p></Link>
        <nav className='hidden md:flex items-center justify-between gap-5'>
            <Link to="/"  className={`text-lg font-semibold ${location.pathname==='/'?'text-white':'text-[#B69A80]'}`}>Home</Link>
            <Link to="/shop?filter=all" className={`text-lg font-semibold ${currentPath==='/shop?filter=all'?'text-white':'text-[#B69A80]'}`}>Shop</Link>
            <Link to='/shop?filter=new'  className={`text-lg font-semibold ${currentPath==='/shop?filter=new'?'text-white':'text-[#B69A80]'}`}>New Arrivals</Link>
            <Link to='/shop?filter=trendy' className={`text-lg font-semibold ${currentPath==='/shop?filter=trendy'?'text-white':'text-[#B69A80]'}`}>Trendy Sneakers</Link>
            {/* <Link to="/" onClick={()=>setActive('Collections')} className={`text-lg font-semibold ${active==='Collections'?'text-white':'text-[#B69A80]'}`}>Collections</Link> */}
        </nav>

        
        {/* wishlist / add to cart / profile */}
        <div className='flex items-center justify-between gap-4 md:gap-6'>
             {/* <div className=''>
            <input type='text' placeholder='Search Sneakers' className='w-full rounded-xl px-4 py-2 text-gray-300 border-2 border-gray-500 bg-[#111111]'/>
            </div> */}
            {/* wishlist */}
           <Link to='/wishlist'><GiSelfLove className='text-[#B69A80] w-6 h-6'/></Link>

            {/* cart */}
            <div className='relative'>
                {totalProducts>0 && 
                (<div className='absolute -top-2 -right-2  rounded-full text-xs w-5 h-5 flex items-center justify-center bg-[#B69A80] text-white text-md font-medium'>
                    {totalProducts}
                </div>)
                }
                <Link to='/cart'><IoCartOutline  className='text-[#B69A80] w-6 h-6'/></Link>
                
            </div>
            {/* profile */}
            <div className='relative group '>
                <button><MdOutlinePersonOutline className='text-[#B69A80] w-6 h-6 cursor-pointer'/></button>
                {/* dropdown menu */}
                <div className='absolute right-0 top-full pt-2 w-36 hidden group-hover:block group-focus-within:block z-50'>
                    <div className='bg-[#222222] border border-[#B69A80]/30 rounded-md shadow-lg overflow-hidden'>
                    <Link to='/account' className='block px-4 py-2 text-[#B69A80] hover:bg-[#B69A80] hover:text-[#111111] transition-colors'>Profile</Link>
                     <button  onClick={handleLogout} className='block w-full text-left px-4 py-2 text-[#B69A80] hover:bg-[#B69A80] hover:text-[#111111] transition-colors cursor-pointer'>Logout</button>
                    </div>
                </div>
            </div>
            {/* navbar button */}
            <div className='md:hidden'>
                <button onClick={()=>setOpen(!open)}><TfiAlignJustify className='text-[#B69A80] w-6 h-6 cursor-pointer' /></button>
            </div>
        </div>

            {
                open &&
                (
                    <nav className='absolute top-0 left-0 w-full h-screen bg-[#1A1A1A] flex flex-col gap-4 p-6 md:hidden z-50'>
                        <a href="" onClick={()=>setOpen(!open)}  className='inline-flex items-center justify-end'><IoIosCloseCircleOutline className='w-6 h-6 text-white bg-[#B69A80] rounded-full' /></a>
                        <Link to="/" onClick={()=>{setOpen(!open)}} className={`text-lg font-semibold ${location.pathname==='/'?'text-white':'text-[#B69A80]'}`}>Home</Link>
                        <Link to="/shop?filter=all" onClick={()=>{setOpen(!open)}} className={`text-lg font-semibold ${currentPath==='/shop?filter=all'?'text-white':'text-[#B69A80]'}`}>Shop</Link>
                        <Link to='/shop?filter=new' onClick={()=>{setOpen(!open)}} className={`text-lg font-semibold ${currentPath==='/shop?filter=new'?'text-white':'text-[#B69A80]'}`}>New Arrivals</Link>
                        <Link to='/shop?filter=trendy' onClick={()=>{setOpen(!open)}} className={`text-lg font-semibold ${currentPath==='/shop?filter=trendy'?'text-white':'text-[#B69A80]'}`}>Trendy Sneakers</Link>
                        {/* <Link to="/" onClick={()=>{setOpen(!open);setActive('Collections')}} className={`text-lg font-semibold ${active==='Collections'?'text-white':'text-[#B69A80]'}`}>Collections</Link> */}
                    </nav>

                )
            }
        
    </div>
  )
}

export default Navbar

