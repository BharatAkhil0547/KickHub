import React ,{useState} from 'react'
import authImage from '../assets/authImage.jpg'
import { PiHandbagSimple } from "react-icons/pi";
import { FaRegHeart } from "react-icons/fa";
import { CiDeliveryTruck } from "react-icons/ci";
import { MdPersonOutline } from "react-icons/md";
import { IoEyeSharp } from "react-icons/io5";
import { MdMailOutline } from "react-icons/md";
import { IoLockClosedOutline } from "react-icons/io5";
import { IoMdEyeOff } from "react-icons/io";

import { signupUser } from '../features/auth/authSlice';
import {useSelector,useDispatch} from 'react-redux'
import {useNavigate} from 'react-router-dom'
import {Link} from 'react-router-dom'
import {toast} from 'sonner'
import Loading from '../components/Loading'


const Signup = () => {
    const dispatch=useDispatch()
    const navigate=useNavigate()
    const loading=useSelector((state)=>state.Auth.loading)
    const [name,setName]=useState('')
    const [email,setEmail]=useState('')
    const [password,setPassword]=useState('')
    const [confirmPassword,setConfirmPassword]=useState('')
    const handleSubmit=async (e)=>{
        e.preventDefault()
        if(password!==confirmPassword){
            toast.error('Password do not match')
            return
        }
        
       try{
        const result=await dispatch(signupUser({username:name,email,password})).unwrap()
        toast.success(result.message||"Signup Successful")
        navigate('/login')
       }
       catch(err){
        toast.error(err||'signup Failed')
       }
    }
    
    
    const [change1,setChange1]=useState(false)
    const [change2,setChange2]=useState(false)

    const handleClick=()=>{
        setChange1(!change1)
        console.log(change1)
    }
    const handleClick2=()=>{
        setChange2(!change2)
    }
    if(loading){
        return <Loading/>
    }
    
  return (
    <div className="min-h-screen flex items-center justify-center  px-2 sm:px-8">

      <div className="flex w-full max-w-7xl h-[600px] mx-auto rounded-2xl shadow-lg overflow-hidden">

        {/* Image section */}
        <div className="relative hidden lg:block w-2/3 h-[600px] shrink-0 ">
          <img
            src={authImage}
            alt="Sneakers"
            className="absolute inset-0 w-full h-full object-cover"
          />

          <div className="absolute inset-0 flex flex-col justify-start p-16">
            <p className="text-[#B69A80] text-md uppercase tracking-widest">
              More than sneakers
            </p>
            <div className='max-w-sm'>
                <p className='text-7xl text-[#F5F1EB] my-4 font-semibold'>Join The Hub</p>
                <p className='text-lg text-[#F5F1EB] font-light'>Create an account to continue your sneaker journey with KickHub</p>
            </div>
            <div className='flex flex-col mt-4 gap-6'>
                <div className='flex items-center gap-4 text-[#B69A80]'>
                    <PiHandbagSimple  className='w-8 h-8 ]'/>
                    <p className='tex-xl max-w-0'>Exclusive Collection</p>
                </div>
                <div className='flex items-center gap-4 text-[#B69A80]'>
                    <FaRegHeart  className='w-8 h-8'/>
                    <p className='tex-xl max-w-20'>Save your Favourites</p>
                </div>
                <div className='flex items-center gap-4 text-[#B69A80]'>
                    <CiDeliveryTruck  className='w-8 h-8'/>
                    <p className='tex-xl max-w-30'>Fast & Secure Delivery</p>
                </div>

            </div>
          </div>
        </div>

        {/* Signup form */}
        <div className="w-full lg:w-1/3 h-full bg-[#B69A80]/45 flex flex-col  justify-start py-16 px-6 ">
        <div className=''>
            <p className='text-6xl font-semibold lg:font-normal text-[#191817]'>Sign Up</p>
            <p className='mt-4 font-normal text-[#655B51] text-base'>Enter your details to create and account and join KickHub</p>
        </div>
        {/*  form */}
        <form onSubmit={handleSubmit} className='flex flex-col gap-4 mt-6'>
            {/* name */}
            <div className='relative'>
                <MdPersonOutline className='w-5 h-5 absolute z-10 top-3 left-3'/>
                <input type="text" value={name} onChange={(e)=>setName(e.target.value)} placeholder='Full Name' className='w-full rounded-xl border border-[#D5C9BC] bg-[#F8F5F0] py-2 pl-10 pr-3 text-[#191817] placeholder:text-[#82776D] outline-none transition-all duration-200 focus:border-[#B8754B] focus:ring-2 focus:bg-white focus:ring-[#B8754B]/15' required/>


            </div>
            {/* email */}
            <div className='relative'>
                <MdMailOutline className='w-5 h-5 absolute z-10 top-3 left-3'/>
                <input type="email" value={email} onChange={(e)=>setEmail(e.target.value)} placeholder='Email address' className='w-full rounded-xl border border-[#D5C9BC] bg-[#F8F5F0] py-2 pl-10 pr-3 text-[#191817] placeholder:text-[#82776D] outline-none transition-all duration-200 focus:border-[#B8754B] focus:ring-2 focus:bg-white focus:ring-[#B8754B]/15' required/>

            </div>
            {/* password */}
            <div className='relative'>
                <IoLockClosedOutline className='w-5 h-5 absolute z-10 top-3 left-3'/>
                <input type={`${change1?'text':'password'}`} value={password} onChange={(e)=>setPassword(e.target.value)} placeholder='password' className='w-full rounded-xl border border-[#D5C9BC] bg-[#F8F5F0] py-2 pl-10 pr-3 text-[#191817] placeholder:text-[#82776D] outline-none transition-all duration-200 focus:border-[#B8754B] focus:ring-2 focus:bg-white focus:ring-[#B8754B]/15' required/>
                <button type='button' onClick={handleClick}>{change1?<IoMdEyeOff className='w-5 h-5 absolute top-2 right-2 cursor-pointer ' />: <IoEyeSharp className='w-5 h-5 absolute top-2 right-2 cursor-pointer'/>}</button>


            </div>
            {/* confirm password */}
            <div className='relative'>
                <IoLockClosedOutline className='w-5 h-5 absolute z-10 top-3 left-3'/>
                <input type={`${change2?'text':'password'}`} value={confirmPassword} onChange={(e)=>setConfirmPassword(e.target.value)} placeholder='Confirm password' className='w-full rounded-xl border border-[#D5C9BC] bg-[#F8F5F0] py-2 pl-10 pr-3 text-[#191817] placeholder:text-[#82776D] outline-none transition-all duration-200 focus:border-[#B8754B] focus:bg-white focus:ring-2 focus:ring-[#B8754B]/15' required/>
                <button type='button' onClick={handleClick2}>{change2?<IoMdEyeOff className='w-5 h-5 absolute top-2 right-2 cursor-pointer' />: <IoEyeSharp className='w-5 h-5 absolute top-2 right-2 cursor-pointer'/>}</button>

            </div>
            <button type='submit' className='w-full bg-black text-white py-2 rounded-xl font-medium mt-4'>Create Account</button>
            <p className=' font-normal text-sm'>Already have and account? <Link to='/login' className='text-[#96785E]'>Login</Link></p>



        </form>
          
        </div>

      </div>
    </div>
  )
}

export default Signup
