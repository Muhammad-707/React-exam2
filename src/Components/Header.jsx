import React from 'react'
import SearchIcon from '@mui/icons-material/Search';
import { Heart, ShoppingCart, User } from "lucide-react";

import i1 from "../assets/Group 1116606595 (1).png"
import i2 from "../assets/material-symbols-light_menu (1).png"


export default function Header() {
  return (
    <>
      <div className='border-b border-gray-200'>
        <div className='max-w-[1170px] mx-auto flex justify-between items-center py-4 px-4 lg:px-0'>
          
          <div>
            <img className='lg:flex hidden' src={i1} alt="Logo" />
            <div className='lg:hidden flex items-center gap-3'>
              <img src={i2} className='w-7 h-7' alt="Menu" />
              <h1 className='font-bold text-[20px] md:text-[24px]'>Exclusive</h1>
            </div>
          </div>

          <nav>
            <ul className='lg:flex hidden gap-7 font-medium'>
              <li className='cursor-pointer hover:underline'>Home</li>
              <li className='cursor-pointer hover:underline'>Contact</li>
              <li className='cursor-pointer hover:underline'>About</li>
              <li className='cursor-pointer hover:underline'>Sign Up</li>
            </ul>
          </nav>

          <div className='flex items-center gap-4 md:gap-10'>
            <div className="bg-[#F5F5F5] w-[244px] p-[7px_12px] lg:flex hidden justify-between items-center rounded-[4px]">
              <input 
                className='bg-transparent border-none outline-none text-[13px] w-full' 
                type="text" 
                placeholder="What are you looking for?" 
              />
              <SearchIcon className='cursor-pointer' />
            </div>
            <div className='flex items-center gap-3 md:gap-6'>
              <Heart className='w-6 h-6 cursor-pointer' />
              <ShoppingCart className='w-6 h-6 cursor-pointer' />
              <User className='w-6 h-6 cursor-pointer' />
            </div>
          </div>

        </div>
      </div>
    </>
  )
}