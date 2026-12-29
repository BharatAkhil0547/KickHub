import React from 'react'
import offer from '../assets/offer.jpeg'
import { FaArrowRight } from "react-icons/fa6";


const Offercard = () => {
  
  return (
    <div className="relative w-full h-[400px] overflow-hidden">

      {/* Background Image */}
      <img
        src={offer}
        alt="Sneaker sale offer"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Content */}
      <div className="absolute inset-0 z-10 flex flex-col items-start justify-center gap-5 px-6 md:px-16 text-white">

        <p className="tracking-[0.25em] uppercase text-md text-black">
          Limited Time Offer
        </p>

        <div className="flex flex-col gap-3 text-black">
          <p className="text-4xl md:text-7xl font-semibold">
            Up to 40% Off
          </p>
          <p className="text-xl font-semibold">
            on Selected Sneakers
          </p>
        </div>

        <button className="cursor-pointer text-lg inline-flex items-center justify-center gap-2 rounded-xl text-white px-6 py-4 bg-black hover:bg-gray-800 transition">
          Shop the Sale <FaArrowRight />
        </button>

      </div>
    </div>
  )
}

export default Offercard
