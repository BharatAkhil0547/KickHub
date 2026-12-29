import React from 'react'
import { FaArrowRight } from "react-icons/fa6";
import update from '../assets/update.jpeg'

const UpdateCard = () => {
  return (
    <div className="relative w-full h-[400px] overflow-hidden">
    
          {/* Background Image */}
          <img
            src={update}
            alt="update "
            className="absolute inset-0 w-full h-full object-cover"
          />
        <div className='absolute inset-0 bg-black/40'/>

    

          {/* Content */}
          
          <div className="absolute inset-y-0 right-0 z-10 flex flex-col items-start justify-center gap-5 px-6 md:px-16 text-white">

            <p className="tracking-[0.25em] uppercase text-sm">
                Join our community
            </p>

            <div className="flex flex-col gap-3">
                <p className="text-3xl md:text-6xl font-semibold">
                Get Exclusive Updates
                </p>

                <p className="text-base md:text-xl font-medium max-w-2xl">
                Be the first to know about new arrivals,
                exclusive drops and special offers.
                </p>
            </div>

            <form className="flex flex-col sm:flex-row gap-3 w-full max-w-lg">
                <input
                type="email"
                placeholder="Enter your email address"
                className="min-w-0 flex-1 rounded-xl px-4 py-3 bg-white text-black placeholder:text-gray-400 outline-none"
                />

                <button
                type="submit"
                className="rounded-xl text-black px-6 py-3 bg-[#B69A80] font-semibold cursor-pointer"
                >
                Subscribe
                </button>
            </form>

            </div>
        </div>
  )
}

export default UpdateCard
