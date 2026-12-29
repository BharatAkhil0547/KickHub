import React from 'react'
import { Link } from 'react-router-dom'
import { IoIosArrowRoundForward } from "react-icons/io";
import { RiDeleteBin5Line } from "react-icons/ri";
import { removeCart,updateCart } from '../features/cart/cartSlice';
import { useDispatch } from 'react-redux';
import {toast} from 'sonner'

const Cartcard = ({sneaker}) => {
    const product=sneaker.productId
    console.log("Sneaker:", sneaker);
    console.log("Product:", product);
    console.log("image",product.image)
    console.log("Selected Size:", sneaker?.selectedSize);
    
    const dispatch=useDispatch()
    const handleIncrease= ()=>{
         dispatch(updateCart({
            productId:product._id,
            selectedSize:sneaker.selectedSize,
            quantity:sneaker.quantity+1
        }))
    }
    const handleDecrease= ()=>{
        if (sneaker.quantity > 1) {
         dispatch(
            updateCart({
                productId: product._id,
                selectedSize: sneaker.selectedSize,
                quantity: sneaker.quantity - 1
            })
        );
    }
        
    }
    const handleDelete=async ()=>{
        try{
            await dispatch(removeCart({productId:product._id,selectedSize:sneaker.selectedSize})).unwrap()
            toast.success('Removed from your cart')
        }
        catch(err){
            console.log(err)
            toast.error('Remove operation Failed')
        }
        
        
        
    }
  return (
    <div  className='flex flex-row justify-between w-full border-b border-gray-300 py-2'>
        {/* item content */}
        <div className='flex items-center justify-center gap-4'>
        <img src={product?.image?.[0] || "/placeholder.png"} alt={product?.name || "Sneaker"}  className='w-30 h-30 bg-[#B69A80]/40'/>
        <div className='flex flex-col'>
            <p className='text-lg md:text-xl font-bold tracking-tight text-[#222222]'>{product.name}</p>
            <p className='text-gray-500 font-normal'>
            <span className=''>{product.color}</span>
            <span className='mx-2'>/</span>
            <span >Size {sneaker.selectedSize?sneaker.selectedSize:product.sizes[0]}</span>
            </p>
            <p className='mt-2'>
            <span className='text-lg font-semibold text-[#171717] mr-2'>{product.price}$</span> <span className='text-gray-600 line-through text-sm'>{product.originalPrice}$</span>
            </p>

        </div>

        </div>
        {/* increase and delete */}
        <div className='flex items-center justify-center gap-6'>
        <p className=''>
            <span onClick={handleDecrease} className='w-6 h-6 rounded-lg bg-gray-200/40 border border-gray-200 px-4 py-2 text-center text-lg cursor-pointer'>-</span>
            <span className='w-6 h-6 rounded-lg bg-gray-200/40 border border-gray-200 px-4 py-2 text-center text-lg cursor-pointer'>{sneaker.quantity>0?sneaker.quantity:1}</span>
            <span onClick={handleIncrease} className='w-6 h-6 rounded-lg bg-gray-200/40 border border-gray-200 px-4 py-2 text-center text-lg cursor-pointer'>+</span>
        </p>
        {/* delete */}
        <div>
            <button onClick={handleDelete} className='cursor-pointer'><RiDeleteBin5Line /></button>

        </div>

        </div>
    </div>
  )
}

export default Cartcard

