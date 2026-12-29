import React from 'react'
import { IoLocationSharp } from "react-icons/io5";
import { FaPhoneAlt } from "react-icons/fa";
import { IoIosMail } from "react-icons/io";

const Footer = () => {
  return (
    <footer className="bg-[#111111] w-full text-white px-6 md:px-16 py-12">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">

        {/* Section 1 */}
        <div className="space-y-4">
          <p className="text-2xl font-bold">KickHub</p>
          <div className="text-gray-400 space-y-2">
            <p>Premium sneakers for every story.</p>
            <p>
              Authentic products, exclusive style, and a
              community of sneaker lovers.
            </p>
          </div>
        </div>

        {/* Section 2 */}
        <div className="flex flex-col gap-4">
          <p className="text-lg font-semibold">Quick Links</p>
          <nav className="flex flex-col items-start gap-3 text-gray-400">
            <a href="#" className="hover:text-white transition">Home</a>
            <a href="#" className="hover:text-white transition">Shop</a>
            <a href="#" className="hover:text-white transition">New Arrivals</a>
            <a href="#" className="hover:text-white transition">Collections</a>
          </nav>
        </div>

        {/* Section 3 */}
        <div className="flex flex-col gap-4">
          <p className="text-lg font-semibold">Contact Us</p>
          <div className="flex flex-col gap-4 text-gray-400">
            <p className="flex items-center gap-3">
              <IoIosMail className="text-lg shrink-0" />
              support@kickhub.com
            </p>

            <p className="flex items-center gap-3">
              <FaPhoneAlt className="text-base shrink-0" />
              9876543210
            </p>

            <p className="flex items-center gap-3">
              <IoLocationSharp className="text-lg shrink-0" />
              Hyderabad, India
            </p>
          </div>
        </div>

      </div>

      {/* Copyright */}
      <div className="border-t border-gray-800 mt-10 pt-6 text-center text-gray-500 text-sm">
        © Bharat Akhil Chaitanya KickHub. All rights reserved.
      </div>
    </footer>
  )
}

export default Footer