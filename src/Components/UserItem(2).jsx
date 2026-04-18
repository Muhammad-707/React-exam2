import React from 'react'
import DeleteIcon from '@mui/icons-material/Delete'
import EditIcon from '@mui/icons-material/Edit'
import InfoIcon from '@mui/icons-material/Info'

export default function UserItem2({ user, onDelete, onEdit, onInfo }) {
    return (
        <div className='w-[270px]'>
            <img className='w-full h-[250px] object-cover' src={user.img} alt="" />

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

                <div className='flex gap-2 mt-5'>
                    <button onClick={() => onDelete(user.id)} className='bg-red-500 text-white px-2 py-1 rounded'>
                        <DeleteIcon />
                    </button>

                    <button onClick={() => onEdit(user)} className='bg-blue-500 text-white px-2 py-1 rounded'>
                        <EditIcon />
                    </button>

                    <button onClick={() => onInfo(user)} className='bg-green-500 text-white px-2 py-1 rounded'>
                        <InfoIcon />
                    </button>
                </div>
            </div>
        </div>
    )
}