import React, { useState, useEffect } from 'react'
import axios from "axios"
import UserItem from './UserItem'

let api = "https://69945548fade7a9ec0f50fe4.mockapi.io/users"

export default function UserList() {
  const [users, setUsers] = useState([])

  async function getUsers() {
    try {
      let { data } = await axios.get(api)
      setUsers(data)
    } catch (error) {
      console.error(error)
    }
  }

  useEffect(() => {
    getUsers()
  }, [])

  return (
    <>
      {users.map(user => (
        <UserItem key={user.id} user={user} />
      ))}
    </>
  )
}