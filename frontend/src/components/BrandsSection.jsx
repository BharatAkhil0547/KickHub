import React from 'react'
import { FaArrowRight } from "react-icons/fa6";
import { SiNike } from "react-icons/si";
import { SiNewbalance } from "react-icons/si";
import { SiAdidas } from "react-icons/si";
import { SiJordan } from "react-icons/si";
import { SiPuma } from "react-icons/si";
import converse from '../assets/converse.png'



const BrandsSection = ({title,description}) => {
  return (
    <div className='flex flex-col mt-5 gap-4 px-2 sm:px-8 md:px-16 py-6'>
            {/* sections */}
            <p className='text-md tracking-[0.25em] uppercase text-[#B69A80]'>{description}</p>
            <div className='flex items-center justify-between gap-4'>
                <p className='text-4xl font-semibold'>{title}</p>
                <p className='flex items-center sm:gap-2 text-gray-600'>View all <span className=''><FaArrowRight /></span></p>
            </div>
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-6 mt-2 gap-6'>
                {/* nike */}
                <div className='flex flex-col items-center gap-2 text-[#FFFFFF] bg-[#F15A24] justify-center rounded-xl py-4 shadow-lg'>
                    <SiNike className='w-8 h-8'/>
                    <p className='text-lg font-semibold'>Nike</p>
                </div>
                {/* jordon */}
                <div className='flex flex-col items-center gap-2 justify-center rounded-xl py-4 shadow-lg bg-[#C8102E] text-[#FFFFFF]'>
                    <SiJordan className='w-8 h-8'/>
                    <p className='text-lg font-semibold'>Jordan</p>
                </div>
                {/* adidas */}
                <div className='flex flex-col items-center gap-2 justify-center rounded-xl py-4 shadow-lg bg-[#111111] text-[#FFFFFF]'>
                    <SiAdidas className='w-8 h-8'/>
                    <p className='text-lg font-semibold'>Adidas</p>
                </div>
                {/* new balance */}
                <div className='flex flex-col items-center gap-2 justify-center rounded-xl py-4 shadow-lg bg-[#E8EDF2] text-[#1D3557]'>
                    <SiNewbalance className='w-8 h-8'/>
                    <p className='text-lg font-semibold text-center'>New Balance</p>
                </div>
                {/* puma */}
                <div className='flex flex-col items-center gap-2 justify-center rounded-xl py-4 shadow-lg bg-[#E31B23] text-[#FFFFFF]'>
                    <SiPuma className='w-8 h-8'/>
                    <p className='text-lg font-semibold'>Puma</p>
                </div>
                {/* converse */}
                <div className='flex flex-col items-center gap-2 justify-center rounded-xl py-4 shadow-lg bg-white'>
                    <img src={converse} alt="" className='w-8 h-8'/>
                    <p className='text-lg font-semibold'>Converse</p>
                </div>
    
            </div>
          
        </div>
  )
}

export default BrandsSection
