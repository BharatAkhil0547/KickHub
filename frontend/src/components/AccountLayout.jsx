
import React from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import { IoPersonOutline, IoHeartOutline } from 'react-icons/io5'
import { HiOutlineCube, HiOutlineLogout } from 'react-icons/hi'
import ProfileSection from '../assets/ProfileSection.png'
import ProfileImage from '../assets/ProfileImage.png'
const AccountLayout = () => {
  const links = [
    { name: 'My Profile', path: '/account/myprofile', Icon: IoPersonOutline },
    { name: 'My Orders', path: '/account/myorder', Icon: HiOutlineCube },
    { name: 'Wishlist', path: '/wishlist', Icon: IoHeartOutline },
  ]
  const user=JSON.parse(localStorage.getItem('user'))
  const handleLogout = () => {
    // Add your Redux logout action here
    console.log('Logout clicked')
  }

  return (
    <div className="min-h-screen bg-[#F5F1EB] p-4 md:p-8">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 md:grid-cols-[260px_1fr]">

        {/* Sidebar */}
        <aside className="rounded-2xl border border-[#E5D9CD] bg-[#FAF7F2] p-5 shadow-sm">
          <div className="mb-8 text-center">
            <div className="mx-auto mb-3 flex h-24 w-24 items-center justify-center rounded-full bg-[#D6C3B2]">
                <img src={ProfileImage} className='rounded-full'/>
              {/* <IoPersonOutline className="h-12 w-12 text-[#191817]" /> */}
            </div>
            <h2 className="text-xl font-bold text-[#191817]">
              {user?.username}
            </h2>
            <p className="mt-1 text-sm text-[#82776D]">
              Manage your account
            </p>
          </div>

          <nav className="space-y-2">
            {
                links.map(({name,path,Icon})=>(
                    <NavLink key={name} to={path} className={({isActive})=>`flex items-center gap-3 px-4 py-3 transition-colors rounded-2xl ${isActive? 'bg-[#B69A80]/40 text-black':'text-[#6B6259] hover:bg-[#EAE2D8]'} `}>
                    <Icon className="h-5 w-5"/>
                    {name}
                    </NavLink>
                ))
            }

            <button
              type="button"
              onClick={handleLogout}
              className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left font-medium text-[#66594E] transition hover:bg-[#F0E7DC]"
            >
              <HiOutlineLogout className="h-5 w-5" />
              Logout
            </button>
          </nav>
        </aside>

        {/* Child page renders here */}
        <main className="w-full flex flex-col gap-4">
          
            {/* name & welcome back section */}
            <div className='relative min-h-[220px] flex items-center rounded-2xl overflow-hidden'>
                <img src={ProfileSection} alt="" className='absolute inset-0 h-full w-full object-cover '/>
                <div className='z-10 absolute flex flex-col px-5 max-w-md my-auto'>
                    <p className='font-semibold uppercase tracking-widest text-[#79563D]'>welcome back</p>
                    <h1 className='mt-2 text-3xl font-bold text-[#191817] sm:text-4xl'>{user?.username}</h1>
                    <div className="mt-3 h-1 w-16 rounded-full bg-[#967052]" />

                    <p className='mt-5 min-w-sm text-base leading-relaxed text-[#51473F] sm:text-lg'>
                        Manage your personal information and account details
                    </p>
                    

                </div>

            </div>
            <div className='bg-[#FAF7F2] p-5 rounded-2xl'>
                <Outlet/>
            </div>
            

        </main>

      </div>
    </div>
  )
}

export default AccountLayout
