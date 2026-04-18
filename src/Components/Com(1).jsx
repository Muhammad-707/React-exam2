



import React from 'react'

export default function Com1 (props) {
  return (
    <>
    <div className='border border-gray-400 w-[170px] hover:bg-[#DB4444] hover:text-white p-[20px] flex flex-col justify-center items-center gap-2 mt-10'>
        <img src={props.img} alt="" />
        <p>{props.p}</p>
    </div>
    </>
  )
}
