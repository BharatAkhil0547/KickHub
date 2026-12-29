import React from 'react'
import {Link} from 'react-router-dom'
import wishlist_hero from '../assets/wishlist_hero.png'
import {useSelector} from 'react-redux'
import { MdOutlineDelete,MdFavoriteBorder } from "react-icons/md";
import ProductCard from '../components/ProductCard';
import { clearWishlist } from '../features/wishlist/wishlistSlice';
import { useDispatch } from 'react-redux';
import Loading from '../components/Loading'
import {toast} from 'sonner'
const WishList = () => {
  const sneakers=useSelector((state)=>state.wishList.wishlist)
  const loading=useSelector((state)=>state.wishList.loading)
  const dispatch=useDispatch()
  const handleClearWishlist=async ()=>{
    try{
      await dispatch(clearWishlist()).unwrap()
    toast.success('Cleared Wishlist')

    }
    catch(err){
      toast.error(err.message||"Failed to clear wishlist")
    }
  }
  if(loading){
    return <Loading/>
  }
  console.log(sneakers)
  return (
    <div className='flex flex-col'>
      <section className='relative w-full overflow-hidden h-[380px] md:h-[420px]'>
        <img src={wishlist_hero} alt="" className="absolute z-0 w-full h-full object-center object-cover" />
        <div className='absolute inset-0 bg-black/35'/>
        {/* hero content */}
        <div className=' absolute inset-0 z-10 flex flex-col px-6 md:px-16'>
          {/* breadcrumb */}
          <div className='pt-5 text-sm text-white/70'>
            <span>Home</span>
            <span className='mx-2'>/</span>
            <span>WishList</span>
          </div>
          {/* content */}
          <div className='max-w-xl my-auto pb-4'>
            <h1 className='text-sm tracking-[0.25em] text-[#B69A80] uppercase mb-4'>Your Favourites</h1>
            <h1 className='text-3xl md:text-5xl ld:text-6xl text-white font-semibold'>My <span className='text-[#B69A80]'>Wishlist</span></h1>
            <p className="mt-2 text-base text-white/90 md:text-lg">
               Sneakers you love, saved for later.
            </p>

          </div>


        </div>



      </section>

      {/*wishlist  products*/}
      {(sneakers.length>0)?(
        <section className='max-w-7xl w-full mx-auto flex flex-col py-6 px-2 sm:px-6 gap-4'>
        <div className='flex items-center justify-between'>
          <p className='text-4xl font-semibold'>{sneakers.length} Saved Items</p>
          <button onClick={handleClearWishlist} className='px-4 py-2 border border-gray-500 rounded-xl flex items-center justify-center gap-2 font-semibold text-md'><MdOutlineDelete className='w-5 h-5'/>Clear Wishlist</button>
        </div>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4'>
          {
            sneakers.map((sneaker,ind)=>(
              <ProductCard key={ind} sneaker={sneaker}/>
            ))
          }

        </div>
        

      </section>

      ):(
        // no wish products
         <section className="flex min-h-[300px] flex-col items-center justify-center px-6 py-16 text-center">

          <h2 className="text-2xl font-semibold text-gray-800">
            Your wishlist is empty
          </h2>

          <p className="mt-2 max-w-md text-gray-500">
            You haven't saved any sneakers yet. Explore your favourite styles
            and add them to your wishlist!
          </p>

          <Link
            to="/shop"
            className="mt-6 rounded-xl bg-black px-6 py-3 font-semibold text-white transition hover:bg-gray-800"
          >
            Explore Sneakers
          </Link>
        </section>
      )}
      



    </div>
  )
}

export default WishList


