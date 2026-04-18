



import React from 'react'

export default function Com2(props) {
  return (
    <>
    <div className='flex flex-col justify-center items-center gap-2'>
        <img src={props.img} alt="" />
        <h1 className='font-semibold text-[20px]'>{props.h1}</h1>
        <p>{props.p}</p>
    </div>
    </>
  )
}
