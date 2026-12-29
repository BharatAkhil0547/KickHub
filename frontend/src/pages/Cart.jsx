import React from 'react'
import { Link,useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { IoIosArrowRoundForward } from "react-icons/io";
import { RiDeleteBin5Line } from "react-icons/ri";
import Cartcard from '../components/Cartcard';
import { ThreeDot } from 'react-loading-indicators';
import Loading from '../components/Loading';

const Cart = () => {
  const navigate=useNavigate()
  const cart =useSelector((state)=>state.Cart.cart)
  const loading =useSelector((state)=>state.Cart.loading)
  const cartProducts=cart.products||[]
  console.log("cartproducts",cartProducts)
  const totalProducts=cartProducts.reduce((sum,item)=>sum+item.quantity,0)
  
  const totalPrice = cart.products.reduce((total, sneaker) => {
    return total + Number(sneaker.productId.price) * sneaker.quantity;
}, 0);
  console.log(cart)
  if(loading){
    return <Loading/>
  }
  
  return (
    <div className=''>
      {
        (cartProducts.length>0)?(
          <section className='max-w-7xl mx-auto flex flex-col gap-4 py-6 px-2 sm:px-8'>
            {/* cart header */}
            <p className='text-sm text-gray-500'>
              <span>Home</span>
              <span className='mx-2'>/</span>
              <span className='text-black'>Cart</span>
            </p>
            <div className='flex items-end justify-between'>
              <div className='flex items-end justify-center gap-2'>
                <p className='text-4xl font-semibold'>Your Cart</p>
                <span className='text-lg text-gray-600'>({cartProducts.length} items)</span>
              </div>
              
              <Link to="/shop" className='flex items-center justify-center gap-2 text-[#B69A80] text-lg'>Continue Shopping <IoIosArrowRoundForward className='w-6 h-6'/></Link>
            </div>
            {/* cart items */}
            <div className='flex flex-col lg:flex-row items-start gap-4'>
              <div className='flex flex-col flex-1 gap-4 bg-white  px-4 py-4 rounded-xl'>
                {
                  cartProducts.map((sneaker,ind)=>(
                    <Cartcard sneaker={sneaker} key={ind}/>
                  ))
                }
                
              </div>
              <div className='w-full lg:w-1/3 rounded-xl flex flex-col  px-4 py-4 bg-white'>
              <p className='text-xl font-semibold mb-6'>Order Summary</p>
              <div className='flex items-start justify-between '>
                <p className='text-gray-700'>Subtotal({cartProducts.length} items) </p>
                <p className='text-black text-md font-medium'>{totalPrice}$</p>
              </div>               
              <div className='flex items-start justify-between border-b pb-4 border-gray-300'>
                <p className='text-gray-700'>Shipping </p>
                <p className='text-black text-md font-medium'>0$</p>
              </div>
              <div className='flex items-start justify-between mt-4'>
                <p className='text-2xl font-semibold'>Total </p>
                <p className='text-xl font-semibold'>{totalPrice}$</p>
              </div>
              <button onClick={()=>navigate('/checkout')} className='inline-flex items-center justify-center gap-2 bg-[#B69A80] px-4 py-4 mt-4 cursor-pointer text-white text-lg font-semibold rounded-xl'> Proceed to Checkout <IoIosArrowRoundForward className='w-6 h-6'/></button>

              </div>

            </div>

          </section>
        ):(
          // no cart 
          <section className="flex min-h-screen flex-col items-center justify-center  px-6 py-16 text-center">

          <h2 className="text-2xl font-semibold text-gray-800">
            Your Cart is empty
          </h2>

          <p className="mt-2 max-w-md text-gray-500">
             Looks like you haven't added any sneakers to your cart yet.
    Explore our collection and find your next favourite pair!
          </p>

          <Link
            to="/shop"
            className="mt-6 rounded-xl bg-black px-6 py-3 font-semibold text-white transition hover:bg-gray-800"
          >
            Explore Sneakers
          </Link>
        </section>
        )
      }
      
      
    </div>
  )
}


export default Cart
