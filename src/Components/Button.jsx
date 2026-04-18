



import React from 'react'

export default function Button(props) {
  return (
    <>
        <button className='bg-[#DB4444] w-[200px] text-white p-3 rounded-md'>{props.children}</button>
    </>
  )
}
