import React from 'react'

export default function UserItem(props) {
  const { user } = props

  return (
    <div  className='w-[270px]'>
      <div>
        <img className='min-w-[270px] h-[250px] object-cover' src={user.img} alt="" />
      </div>

      <div className='flex flex-col gap-3 p-2'>
        <h1>{user.name}</h1>

        <div className='flex gap-3'>
          <p className='text-[#DB4444]'>${user.price}</p>
          <p className='text-gray-400 line-through'>${user.price2}</p>
        </div>

          <div className='flex gap-3'>
            <span>⭐⭐⭐⭐⭐</span>
            <p className='text-gray-400'>({user.number})</p>
          </div>
      </div>
    </div>
  )
}