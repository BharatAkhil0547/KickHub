import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { FaArrowRight } from "react-icons/fa6";
import ProductCard from '../components/ProductCard'
import {Link} from 'react-router-dom'

const ProductsHome = ({ID,title,description,productState}) => {
    const sneakers=useSelector(state=>state.products.items)
  return (
    <div id={ID} className='flex flex-col mt-5 gap-4 px-4 sm:px-8 md:px-16 py-6'>
        {/* sections */}
        <p className='text-md tracking-[0.25em] uppercase text-[#B69A80]'>{description}</p>
        <div className='flex items-center justify-between gap-4'>
            <p className='text-4xl font-semibold'>{title}</p>
            <Link to={productState==='start'?'/shop?filter=trendy':'/shop?filter=new'} className='flex items-center gap-2 text-gray-600'>View all <span className=''><FaArrowRight /></span></Link>
        </div>
        <div className='grid grid-cols-1 sm:grid-cols-2  xl:grid-cols-4 mt-2 gap-4 mx-auto sm:mx-0'>
            {
                productState==='start'?
                (sneakers.slice(0,4).map((sneaker,ind)=>(
                    <div key={ind}>
                        <ProductCard sneaker={sneaker}/>
                    </div>
                ))):
                (
                    sneakers.slice(-4).map((sneaker,ind)=>(
                    <div key={ind}>
                        <ProductCard sneaker={sneaker}/>
                    </div>
                ))

                )
            }

        </div>
      
    </div>
  )
}

export default ProductsHome
