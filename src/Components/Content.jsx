import i1 from "../assets/1126a357e5011a6f245df4c38eae015c7c9ccbe7.png"
import i2 from "../assets/dc40ba897215f42e5883a64157f0aa3a4d1a866a.jpg"
import i3 from "../assets/Frame 883 (1).png"
import i4 from "../assets/Rectangle 18.png"
import i5 from "../assets/Category-CellPhone (1).png"
import i6 from "../assets/Category-Computer (1).png"
import i7 from "../assets/Category-SmartWatch (1).png"
import i8 from "../assets/Category-Headphone (1).png"
import i9 from "../assets/Category-Gamepad (1).png"
import i10 from "../assets/JBL_BOOMBOX_2_HERO_020_x1 (1) 1 (1).png"

import i11 from "../assets/1c360f790c1817d3afa266b3c9f8c81ff0ed4428.png"
import i12 from "../assets/455c8d6408463f7e8f57dd3048a2444dbfa0cb90.jpg"
import i13 from "../assets/e5659d572977438364a41d7e8c9d1e9a794d43ed.png"
import i14 from "../assets/15315cd15102562cf220504d288fa568eaa816dd.png"

import i15 from "../assets/Services (3).png"
import i16 from "../assets/Services (4).png"
import i17 from "../assets/Services (5).png"

import React from 'react'
import { ArrowRight, ArrowLeft, Plus } from 'lucide-react'
import Button from "./Button"
import Com1 from "./Com(1)"
import Com2 from "./Com(2)"
import UserList from "./UserList"
import UserList2 from "./UserList(2)"


export default function Content() {
  return (
    <>
      <div className='max-w-[1170px] mx-auto mt-10 px-4 md:px-0'>
        <div className='flex flex-col md:flex-row justify-between items-start gap-10 md:gap-15'>
          <div className='hidden md:flex flex-col gap-4 min-w-[200px]'>
            <p>Woman’s Fashion</p>
            <p>Men’s Fashion</p>
            <p>Electronics</p>
            <p>Home & Lifestyle</p>
            <p>Medicine</p>
            <p>Sports & Outdoor</p>
            <p>Baby’s & Toys</p>
            <p>Groceries & Pets</p>
            <p>Health & Beauty</p>
          </div>
          <div className='hidden md:block border border-gray-300 h-[350px]'></div>
          
          <div className='bg-black text-white w-full md:w-[920px] min-h-[300px] md:h-[360px] p-[20px] md:p-[10px_40px]'>
            <div className='flex flex-col md:flex-row items-center justify-between'>
              <div className='flex flex-col gap-3'>
                <div className='flex items-center gap-5'>
                  <img className='w-[40px] md:w-[50px]' src={i1} alt="" />
                  <p className='text-sm md:text-base'>iPhone 14 Series</p>
                </div>
                <h1 className='text-[32px] md:text-[48px] font-semibold leading-tight'>Up to 10% <br /> off Voucher</h1>
                <button className='flex items-center w-[110px] gap-2 border-b pb-2 mb-6 md:mb-0'>Shop Now <ArrowRight /></button>
              </div>
              <div>
                <img className='w-full max-w-[300px] md:max-w-[450px]' src={i2} alt="" />
              </div>
            </div>
            <div className='flex justify-center items-center mt-4'>
              <img src={i3} alt="" />
            </div>
          </div>
        </div>
      </div>

      <div className='max-w-[1170px] mx-auto mt-20 px-4 md:px-0'>
        <div className='flex items-center gap-3'>
          <img src={i4} alt="" />
          <p className='text-[#DB4444] font-semibold text-[16px]'>Today’s</p>
        </div>
        <div className='flex flex-col md:flex-row md:items-center justify-between mt-5 gap-6'>
          <div className='flex flex-col md:flex-row md:items-center gap-6 md:gap-20'>
            <h1 className='text-[28px] md:text-[36px] font-semibold'>Flash Sales</h1>
            <div className='flex items-center gap-3'>
              <div className='text-center'>
                <p className='text-xs'>Days</p>
                <h1 className='text-[24px] md:text-[36px] font-bold'>03</h1>
              </div>
              <div className='text-[#DB4444] text-[24px] md:text-[30px] font-bold '>:</div>
              <div className='text-center'>
                <p className='text-xs'>Hours</p>
                <h1 className='text-[24px] md:text-[36px] font-bold'>23</h1>
              </div>
              <div className='text-[#DB4444] text-[24px] md:text-[30px] font-bold  '>:</div>
              <div className='text-center'>
                <p className='text-xs'>Minutes</p>
                <h1 className='text-[24px] md:text-[36px] font-bold'>19</h1>
              </div>
              <div className='text-[#DB4444] text-[24px] md:text-[30px] font-bold  '>:</div>
              <div className='text-center'>
                <p className='text-xs'>Seconds</p>
                <h1 className='text-[24px] md:text-[36px] font-bold'>56</h1>
              </div>
            </div>
          </div>
          <div className='flex items-center gap-3'>
            <div className='bg-[#F5F5F5] p-3 rounded-[50%]'>
              <ArrowLeft />
            </div>
            <div className='bg-[#F5F5F5] p-3 rounded-[50%]'>
              <ArrowRight />
            </div>
          </div>
        </div>
        <div >
          <div className='flex items-center gap-10 overflow-x-auto mt-10 no-scrollbar'>
            <UserList/>
          </div>
          <div className='flex items-center justify-center mt-10'>
            <Button>View All Products</Button>
          </div>
        </div>
      </div>

      <hr className='max-w-[1170px] mx-auto border border-gray-300 my-10' />

      <div className='max-w-[1170px] mx-auto my-10 px-4 md:px-0'>
        <div className='flex items-center gap-3'>
          <img src={i4} alt="" />
          <p className='text-[#DB4444] font-semibold text-[16px]'>Categories</p>
        </div>
        <div className='flex items-center justify-between mt-5'>
          <h1 className='text-[28px] md:text-[36px] font-semibold'>Browse By Category</h1>
          <div className='hidden md:flex items-center gap-3'>
            <div className='bg-[#F5F5F5] p-3 rounded-[50%]'>
              <ArrowLeft />
            </div>
            <div className='bg-[#F5F5F5] p-3 rounded-[50%]'>
              <ArrowRight />
            </div>
          </div>
        </div>
        <div className='grid grid-cols-2 sm:grid-cols-3 md:flex md:items-center justify-between gap-4 mt-10'>
          <Com1 img={i5} p="Phones" />
          <Com1 img={i6} p="Computers" />
          <Com1 img={i7} p="SmartWatch" />
          <Com1 img={i8} p="Headphones" />
          <Com1 img={i9} p="Gaming" />
          <Com1 img={i6} p="Computers" />
        </div>
      </div>

      <div className='max-w-[1170px] mx-auto mt-20 px-4 md:px-0'>
        <div className='flex items-center gap-3'>
          <img src={i4} alt="" />
          <p className='text-[#DB4444] font-semibold text-[16px]'>This Month</p>
        </div>
        <div className='flex items-center justify-between mt-5'>
          <h1 className='text-[28px] md:text-[36px] font-semibold'>Best Selling Products</h1>
          <Button>View All</Button>
        </div>
        <div >
          <div className='flex items-center gap-10 overflow-x-auto mt-10 no-scrollbar'>
            <UserList/>
          </div>
        </div>
      </div>

      <div className='max-w-[1170px] mx-auto mt-20 px-4 md:px-0'>
        <div className='flex flex-col-reverse md:flex-row items-center justify-between min-h-[500px] bg-black text-white p-6 md:p-[30px_60px]'>
          <div className='flex flex-col gap-5 text-center md:text-left mt-10 md:mt-0'>
            <p className='text-[#00FF66] font-semibold'>Categories</p>
            <h1 className='text-[32px] md:text-[48px] font-semibold leading-tight'>Enhance Your <br className='hidden md:block' /> Music Experience</h1>
            <div className='flex items-center justify-center md:justify-start gap-3 mt-5'>
              {[
                {val: '23', label: 'Hours'},
                {val: '05', label: 'Days'},
                {val: '59', label: 'Minutes'},
                {val: '35', label: 'Seconds'}
              ].map((item, idx) => (
                <div key={idx} className='bg-white text-black w-14 h-14 md:w-16 md:h-16 flex flex-col justify-center items-center rounded-[50%]'>
                  <p className='font-bold text-sm md:text-base'>{item.val}</p>
                  <p className='text-[9px] md:text-[11px]'>{item.label}</p>
                </div>
              ))}
            </div>
            <button className='bg-[#00FF66] mt-4 mx-auto md:mx-0 text-black font-semibold w-[170px] py-3 rounded-[4px]'>Buy Now!</button>
          </div>
          <div>
            <img className='w-full max-w-[300px] md:max-w-[600px]' src={i10} alt="" />
          </div>
        </div>
      </div>

      <div className='max-w-[1170px] mx-auto mt-20 px-4 md:px-0'>
        <div className='flex items-center gap-3'>
          <img src={i4} alt="" />
          <p className='text-[#DB4444] font-semibold text-[16px]'>Our Products</p>
        </div>
        <div className='mt-5'>
          <h1 className='text-[28px] md:text-[36px] font-semibold'>Explore Our Products</h1>
        </div>
        <div className='flex flex-wrap justify-center md:justify-start gap-7 mt-10 lg:ml-0 ml-15'>
          <UserList2/>
        </div>
        <div className='flex items-center justify-center mt-10'>
            <Button>View All Products</Button>
          </div>
      </div>

      <div className='max-w-[1170px] mx-auto mt-20 px-4 md:px-0'>
        <div className='flex items-center gap-3'>
          <img src={i4} alt="" />
          <p className='text-[#DB4444] font-semibold text-[16px]'>Featured</p>
        </div>
        <h1 className='text-[28px] md:text-[36px] font-semibold mt-5'>New Arrival</h1>
        
        <div className='flex flex-col lg:flex-row gap-6 mt-10'>
          <div
            className="relative w-full lg:w-[570px] h-[400px] md:h-[600px] bg-black bg-cover bg-center flex items-end p-6 md:p-[30px] text-white"
            style={{ backgroundImage: `url(${i11})`, backgroundSize: 'contain', backgroundRepeat: 'no-repeat', backgroundPosition: 'center' }}>
            <div className="absolute inset-0 bg-black/20"></div>
            <div className='relative flex flex-col gap-3'>
              <h1 className='text-[20px] md:text-[24px] font-semibold'>PlayStation 5</h1>
              <p className='text-sm'>Black and White version of the PS5 <br /> coming out on sale.</p>
              <button className='font-medium border-b w-fit'>Shop Now</button>
            </div>
          </div>

          <div className='flex flex-col gap-6 w-full lg:w-auto'>
            <div
              className="relative w-full lg:w-[570px] h-[284px] bg-cover bg-center flex items-end p-6 md:p-[30px] text-white"
              style={{ backgroundImage: `url(${i12})` }}
            >
              <div className="absolute inset-0 bg-black/40"></div>
              <div className="relative">
                <h1 className='text-[20px] md:text-[24px] font-semibold'>Women’s Collections</h1>
                <p className='text-sm'>Featured woman collections that <br /> give you another vibe.</p>
                <button className='font-medium border-b w-fit'>Shop Now</button>
              </div>
            </div>

            <div className='flex flex-col md:flex-row gap-6'>
              <div
                className="relative w-full md:w-[273px] h-[290px] bg-black bg-cover bg-center flex items-end p-6 md:p-[30px] text-white"
                style={{ backgroundImage: `url(${i13})`, backgroundSize: 'contain', backgroundRepeat: 'no-repeat' }}>
                <div className="absolute inset-0 bg-black/20"></div>
                <div className="relative">
                  <h1 className='text-[20px] md:text-[24px] font-semibold'>Speakers</h1>
                  <p className='text-sm'>Amazon wireless speakers</p>
                  <button className='font-medium border-b w-fit mt-2'>Shop Now</button>
                </div>
              </div>
              <div
                className="relative w-full md:w-[273px] bg-black h-[290px] bg-cover bg-center flex items-end p-6 md:p-[30px] text-white"
                style={{ backgroundImage: `url(${i14})`, backgroundSize: 'contain', backgroundRepeat: 'no-repeat' }}>
                <div className="absolute inset-0 bg-black/20"></div>
                <div className="relative">
                  <h1 className='text-[20px] md:text-[24px] font-semibold'>Perfume</h1>
                  <p className='text-sm'>GUCCI INTENSE OUD EDP</p>
                  <button className='font-medium border-b w-fit mt-2'>Shop Now</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className='flex flex-col md:flex-row justify-around items-center gap-10 max-w-[1170px] mx-auto mt-20 mb-20 px-4'>
        <Com2 img={i15} h1='FREE AND FAST DELIVERY' p='Free delivery for all orders over $140'/>
        <Com2 img={i16} h1='24/7 CUSTOMER SERVICE' p='Friendly 24/7 customer support'/>
        <Com2 img={i17} h1='MONEY BACK GUARANTEE' p='We return money within 30 days'/>
      </div>
    </>
  )
}