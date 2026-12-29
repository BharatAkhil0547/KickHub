import React, { Profiler } from 'react'
import Home from './pages/Home'
import Shop from './pages/Shop'
import Cart from './pages/Cart'
import WishList from './pages/WishList'
import ProductDetails from './pages/ProductDetails'
import {Routes,Route,Navigate} from 'react-router-dom'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Checkout from './pages/Checkout'
import MainLayout from './components/MainLayout'
import { Toaster } from 'sonner'
import AccountLayout from './components/AccountLayout'
import MyProfile from './pages/account/MyProfile'
import MyOrders from './pages/account/MyOrders'
import OrderDetails from './pages/account/OrderDetails'
import OrderPlaced from './pages/OrderPlaced'
import ProtectedRoute from './routes/ProtectedRoute'
const App = () => {
  return (
    <div className='bg-[#F5F1EB]'>
      <Toaster position='top-center' toastOptions={{style:{background:'#000000',color:'#ffffff', border: "1px solid #333333"}}}/>
      <Routes>
        <Route path='/login' element={<Login/>}/>
        <Route path='/signup' element={<Signup/>}/>

        <Route element={<MainLayout/>}>
          <Route path='/' element={<Home/>}/>
          <Route path='/shop' element={<Shop/>}/>
          <Route path='/product/:id' element={<ProductDetails/>}/>
          <Route path='/cart' element={<Cart/>}/>
          {/* protected route */}
          <Route path='/wishlist' element={<ProtectedRoute><WishList/></ProtectedRoute>}/>
          <Route path='/checkout' element={<ProtectedRoute><Checkout/></ProtectedRoute>}/>
          <Route path='/account' element={<ProtectedRoute><AccountLayout/></ProtectedRoute>}>
            <Route index element={<MyProfile/>}/>
            <Route path='myprofile' element={<MyProfile/>}/>
            <Route path='myorder' element={<MyOrders/>}/>
            <Route path='myorder/:orderId' element={<OrderDetails/>}/>
          </Route>
           <Route path='/orderplaced' element={<ProtectedRoute><OrderPlaced/></ProtectedRoute>}/>
        </Route>


      </Routes>
    </div>
  )
}

export default App
