import React,{useState} from 'react'
import { FaShippingFast } from "react-icons/fa";
import { IoPersonOutline } from "react-icons/io5";
import { FiPhone } from "react-icons/fi";
import { MdOutlineMailOutline } from "react-icons/md";
import { IoLocationOutline } from "react-icons/io5";
import { PiCity } from "react-icons/pi";
import { IoMapOutline } from "react-icons/io5";
import { GoHash } from "react-icons/go";
import { useSelector,useDispatch } from 'react-redux';
import { FaCreditCard, FaMinus, FaPlus, FaArrowRight ,FaShoppingBag} from 'react-icons/fa'
import { SiGooglepay } from 'react-icons/si'
import { Link ,useNavigate} from 'react-router-dom';
import { addOrder } from '../features/orders/orderSlice';
import { clearCart } from '../features/cart/cartSlice';
import {toast} from 'sonner'
const Checkout = () => {
  const [userInfo, setUserInfo]=useState({
    fullName:"",
    phone:"",
    email:"",
    address:"",
    city:"",
    state:"",
    pincode:""
  })
  const [paymentMethod,setPaymentMethod]=useState('COD')
  const handleChange=(e)=>{
    const {name,value}=e.target
    setUserInfo((prev)=>({
      ...prev,
      [name]:value
    }))
    
  }
  const dispatch=useDispatch()
  const cart=useSelector(state=>state.Cart.cart)
  cart.products.map((item)=>console.log("product",item.quantity))
  const totalproducts=cart.products.reduce((sum,item)=>sum+(item.quantity||1),0)
  const totalPrice=cart.products.reduce((sum,item)=>sum+item.quantity*item.productId.price,0)
  const cartProducts=cart.products
  console.log('cart',cartProducts)
  const navigate=useNavigate()

const handlePlaceOrder = async () => {
    if (
        !userInfo.fullName ||
        !userInfo.phone ||
        !userInfo.email ||
        !userInfo.address ||
        !userInfo.city ||
        !userInfo.state ||
        !userInfo.pincode
    ) {
        toast.error('Please fill in all shipping details');
        return;
    }

    if (!cart.products.length) {
        toast.error('Your cart is empty');
        return;
    }

    const orderData = {
        paymentMethod,
        shippingAddress: {
            fullName: userInfo.fullName,
            phone: userInfo.phone,
            email:userInfo.email,
            address: userInfo.address,
            city: userInfo.city,
            state: userInfo.state,
            pincode: userInfo.pincode,
            country: 'India'
        }
    };

    try {
        await dispatch(addOrder(orderData)).unwrap();

        // Clear the local Redux cart after successful order creation.
        // Use this if clearCart is a normal Redux reducer action.
        dispatch(clearCart());

        toast.success('Order placed successfully');
        navigate('/orderplaced');
    }
    catch (err) {
        toast.error(
            typeof err === 'string'
                ? err
                : err?.message || 'Failed to place order'
        );
    }
};


  return (
    
      <div className='w-full flex flex-col lg:flex-row gap-6 max-w-7xl mx-auto min-h-screen px-2 sm:px-8'>
        {/* checkout and address */}
        <div className='h-full lg:w-2/3 flex flex-col'>
        {/* checkout title */}
        <div className='mt-10 px-4'>
          <p className='text-6xl font-normal '>Checkout</p>
          <p className='text-base mt-2 leadin-relaxed '>Enter your delivery information to get your order</p>
        </div>
        {/* shipping address */}
        <div className='w-full bg-white rounded-2xl flex flex-col gap-6 item-start pl-4 py-6 px-6 mt-4'>
          <p className='text-3xl inline-flex items-center gap-4'> <FaShippingFast className='w-8 h-8' />Shipping Address</p>
          <div className='flex flex-col md:flex-row items-center gap-3 mt-4'>
            {/* full name and phone number */}
            <div className='relative w-full'>
              <IoPersonOutline  className='w-5 h-5 absolute top-3 left-3 '/>
              <input type="text" name='fullName' value={userInfo.fullName} onChange={handleChange} placeholder='Full Name' className='w-full rounded-xl border border-[#D5C9BC] bg-[#F8F5F0] py-2 pl-10 pr-3 text-[#191817] placeholder:text-[#82776D] outline-none transition-all duration-200 focus:border-[#B8754B] focus:ring-2 focus:bg-white focus:ring-[#B8754B]/15'/>


            </div>
            <div className='relative w-full'>
              <FiPhone  className='w-5 h-5 absolute top-3 left-3 '/>
              <input type="text" name='phone' value={userInfo.phone} onChange={handleChange} placeholder='Phone Number' className='w-full rounded-xl border border-[#D5C9BC] bg-[#F8F5F0] py-2 pl-10 pr-3 text-[#191817] placeholder:text-[#82776D] outline-none transition-all duration-200 focus:border-[#B8754B] focus:ring-2 focus:bg-white focus:ring-[#B8754B]/15'/>


            </div>
            

          </div>
          {/* email address */}
          <div className='relative w-full'>
              <MdOutlineMailOutline  className='w-5 h-5 absolute top-3 left-3 '/>
              <input type="text" name='email' value={userInfo.email} onChange={handleChange} placeholder='Email Address' className='w-full rounded-xl border border-[#D5C9BC] bg-[#F8F5F0] py-2 pl-10 pr-3 text-[#191817] placeholder:text-[#82776D] outline-none transition-all duration-200 focus:border-[#B8754B] focus:ring-2 focus:bg-white focus:ring-[#B8754B]/15'/>


            </div>
            {/* address */}
            <div className='relative w-full'>
              <IoLocationOutline  className='w-5 h-5 absolute top-3 left-3 '/>
              <input type="text" name='address' value={userInfo.address} onChange={handleChange} placeholder='Address' className='w-full rounded-xl border border-[#D5C9BC] bg-[#F8F5F0] py-2 pl-10 pr-3 text-[#191817] placeholder:text-[#82776D] outline-none transition-all duration-200 focus:border-[#B8754B] focus:ring-2 focus:bg-white focus:ring-[#B8754B]/15'/>


            </div>
            <div className='flex flex-col md:flex-row item-center gap-3'>
              {/* city */}
              <div className='relative w-full'>
              <PiCity  className='w-5 h-5 absolute top-3 left-3 '/>
              <input type="text" name='city' value={userInfo.city} onChange={handleChange} placeholder='City' className='w-full rounded-xl border border-[#D5C9BC] bg-[#F8F5F0] py-2 pl-10 pr-3 text-[#191817] placeholder:text-[#82776D] outline-none transition-all duration-200 focus:border-[#B8754B] focus:ring-2 focus:bg-white focus:ring-[#B8754B]/15'/>

              </div>
              {/* state */}
              <div className='relative w-full'>
              <IoMapOutline  className='w-5 h-5 absolute top-3 left-3 '/>
              <input type="text" name='state' value={userInfo.state} onChange={handleChange} placeholder='State' className='w-full rounded-xl border border-[#D5C9BC] bg-[#F8F5F0] py-2 pl-10 pr-3 text-[#191817] placeholder:text-[#82776D] outline-none transition-all duration-200 focus:border-[#B8754B] focus:ring-2 focus:bg-white focus:ring-[#B8754B]/15'/>

              </div>
              {/* pincode */}
              <div className='relative w-full'>
              <GoHash  className='w-5 h-5 absolute top-3 left-3 '/>
              <input type="text" name='pincode' value={userInfo.pincode} onChange={handleChange} placeholder='PIN Code' className='w-full rounded-xl border border-[#D5C9BC] bg-[#F8F5F0] py-2 pl-10 pr-3 text-[#191817] placeholder:text-[#82776D] outline-none transition-all duration-200 focus:border-[#B8754B] focus:ring-2 focus:bg-white focus:ring-[#B8754B]/15'/>

              </div>

            </div>

        </div>
        {/* payment */}
        <div className='w-full flex flex-col p-4 bg-white my-4 rounded-2xl'>
          <div>
            <p  className="flex items-center gap-3 text-2xl font-semibold"> <FaCreditCard className='w-8 h-8' />Shipping Address</p>
            <p className="mb-5 mt-2 text-sm text-stone-600">choose your preferred payment option</p>
          </div>
          <div className='space-y-3'>
            {[
              {
                  id: 'Stripe',
                  title: 'Pay with Card (Stripe)',
                  description: 'Credit and debit card payments',
                  Icon: FaCreditCard,
                },
                {
                  id: 'UPI',
                  title: 'UPI Payment',
                  description: 'Pay using your preferred UPI app',
                  Icon: SiGooglepay,
                },
                {
                  id: 'COD',
                  title: 'Cash on Delivery',
                  description: 'Pay when your order arrives',
                  Icon: FaShoppingBag,
                },].map(option=>(
                    <label key={option.id} htmlFor={option.id} className={`flex cursor-pointer items-center gap-4 rounded-xl border p-4 transition ${paymentMethod===option.id?'border-[#A77750] bg-[#EDE1D3]':'border-[#DED5CB] bg-[#F8F5F0] hover:border-[#B69A80]'}`}>
                      <input id={option.id} type="radio" name='paymentMethod'  value={option.id} checked={paymentMethod===option.id} onChange={()=>setPaymentMethod(option.id)} className='accent-[#946A49]'/>
                      <option.Icon className='shrink-0 text-xl'/>
                      <div>
                        <p className='font-semibold'>{option.title}</p>
                        <p className='mt-1 text-sm text-stone-600'>{option.description}</p>
                      </div>
                    </label>
                  ))
                  
            }

          </div>


        </div>


        </div>
        {/* order summary */}
        <aside className='w-full lg:w-1/3 flex flex-col rounded-2xl border h-full border-white/70 bg-white p-5 mt-10 mb-4 shadow-sm sm:p-7 lg:stikcy lg:top-6'>
        <div className='mb-5 flex items-center justify-between'>
          <h2 className='inline-flex items-center gap-2 text-2xl font-semibold'><FaShoppingBag className="text-[#946A49]" /> Order Summary</h2>
          <span className='text-sm text-stone-600'>{totalproducts} items</span>
        </div>
        {
          !cartProducts.length?
          (
            <p className='text-center py-6 text-stone-500'>Your Cart is Empty</p>
          ):
          (
          <div className="divide-y divide-[#E4DAD0]">
                {cart.products.map((item,ind) => (
                  <div key={ind} className="flex gap-3 py-4">
                    <div className="flex h-25 w-25 shrink-0 items-center justify-center rounded-xl bg-[#EDE5DC]">
                      <img
                        src={item?.productId.image?.[0]}
                        alt={item?.productId?.name}
                        className="h-full w-full object-contain"
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="line-clamp-2 text-sm font-semibold">
                        {item?.productId?.name}
                      </p>

                      <p className="mt-2 font-semibold">
                        ₹{(
                          Number(item?.productId?.price) * (item.quantity || 1)
                        ).toLocaleString('en-IN')}
                      </p>

                      <p className="mt-1 text-xs text-stone-500">
                        Quantity: {item.quantity || 1}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
          )
        }
        <div className='mt-5 space-y-3 border-t border-[#E4DAD0] pt-5'>
          <div className='flex justify-between text-sm'>
            <span className="text-stone-600">Subtotal</span>
                <span className="font-medium">
                  {totalPrice}$
                </span>

          </div>
          <div className="flex justify-between text-sm">
                <span className="text-stone-600">Shipping</span>
                <span className="font-medium text-green-700">Free</span>
          </div>

        </div>
        <div className="flex justify-between border-t border-[#E4DAD0] pt-2 text-xl font-bold mt-4">
                <span>Total</span>
                <span>{totalPrice}$</span>
        </div>
        <button type='submit' onClick={handlePlaceOrder} disabled={!cartProducts.length} className='mt-6 flex w-full items-center justify-center gap-3 rounded-xl bg-[#10100F] px-5 py-4 font-semibold text-white transition disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer'>Place Order <FaArrowRight /></button>
        <p className="mt-4 text-center text-xs text-stone-600">
              Your information is secure and encrypted.
        </p>
        </aside>

      </div>
    
  )
}

export default Checkout

