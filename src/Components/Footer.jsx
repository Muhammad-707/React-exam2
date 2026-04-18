import i1 from "../assets/Vector (16).png"
import i2 from "../assets/Frame 741.png"

import React from 'react'

export default function Footer() {
  return (
    <>
      <div className='bg-black text-white p-[50px_0]'>
        <div className='max-w-[1170px] mx-auto flex flex-col md:flex-row flex-wrap lg:flex-nowrap justify-between gap-10 px-6 lg:px-0'>
          
          <div className='flex flex-col gap-3 min-w-[200px]'>
            <h1 className='text-[24px] font-bold'>Exclusive</h1>
            <p className='text-[20px] font-medium'>Subscribe</p>
            <p className='text-[14px]'>Get 10% off your first order</p>
            <div className='flex justify-between items-center p-[10px_15px] border border-white rounded-[4px] w-full max-w-[220px]'>
              <input 
                className="bg-transparent border-none outline-none text-[14px] w-full" 
                type="text" 
                placeholder='Enter your email' 
              />
              <img src={i1} className="w-5 h-5 cursor-pointer" alt="send" />
            </div>
          </div>

          <div className='flex flex-col gap-3 max-w-[180px]'>
            <h1 className='text-[20px] font-medium'>Support</h1>
            <p className='text-[14px]'>111 Bijoy sarani, Dhaka, DH 1515, Bangladesh.</p>
            <p className='text-[14px]'>exclusive@gmail.com</p>
            <p className='text-[14px]'>+88015-88888-9999</p>
          </div>

          <div className='flex flex-col gap-3'>
            <h1 className='text-[20px] font-medium'>Account</h1>
            <p className='text-[14px] cursor-pointer hover:underline'>My Account</p>
            <p className='text-[14px] cursor-pointer hover:underline'>Cart</p>
            <p className='text-[14px] cursor-pointer hover:underline'>Wishlist</p>
            <p className='text-[14px] cursor-pointer hover:underline'>Shop</p>
          </div>

          <div className='flex flex-col gap-3'>
            <h1 className='text-[20px] font-medium'>Quick Link</h1>
            <p className='text-[14px] cursor-pointer hover:underline'>Privacy Policy</p>
            <p className='text-[14px] cursor-pointer hover:underline'>Terms Of Use</p>
            <p className='text-[14px] cursor-pointer hover:underline'>FAQ</p>
            <p className='text-[14px] cursor-pointer hover:underline'>Contact</p>
          </div>

          <div className='flex flex-col gap-3'>
            <h1 className='text-[20px] font-medium'>Social</h1>
            <div className='mt-2'>
              <img src={i2} className='cursor-pointer max-w-[150px] md:max-w-none' alt="socials" />
            </div>
          </div>

        </div>

        {/* Копирайт (обычно добавляется в футер) */}
        <div className='border-t border-gray-800 mt-10 pt-6 text-center text-gray-500 text-[14px]'>
          <p>© Copyright Rimel 2026. All rights reserved</p>
        </div>
      </div>
    </>
  )
}