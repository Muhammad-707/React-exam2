import React, { useState, useEffect } from 'react'
import axios from "axios"
import UserItem2 from './UserItem(2)'
import AddModal from "./AddModal"
import EditModal from "./EditModal"
import Dialog from "@mui/material/Dialog"

let api = "https://69945548fade7a9ec0f50fe4.mockapi.io/users"

export default function UserList2() {
    const [users, setUsers] = useState([])

    const [open, setOpen] = useState(false)
    const [img, setImg] = useState("")
    const [name, setName] = useState("")
    const [price, setPrice] = useState("")

    const [openEdit, setOpenEdit] = useState(false)
    const [imgEdit, setImgEdit] = useState("")
    const [nameEdit, setNameEdit] = useState("")
    const [priceEdit, setPriceEdit] = useState("")
    const [idx, setIdx] = useState(null)

    const [openInfo, setOpenInfo] = useState(false)
    const [user, setUser] = useState({})

    async function getUsers() {
        try {
            let { data } = await axios.get(api)
            setUsers(data)
        } catch (error) {
            console.error(error)
        }
    }

    async function onDelete(id) {
        try {
            await axios.delete(`${api}/${id}`)
            getUsers()
        } catch (error) {
            console.error(error)
        }
    }

    async function addUser() {
        let user = {
            img,
            name,
            price,
            price2: price,
            number: 50,
            status: false
        }

        try {
            await axios.post(api, user)
            getUsers()
            setOpen(false)
            setImg("")
            setName("")
            setPrice("")
        } catch (error) {
            console.error(error)
        }
    }

    const onEdit = (user) => {
        setOpenEdit(true)
        setImgEdit(user.img)
        setNameEdit(user.name)
        setPriceEdit(user.price)
        setIdx(user.id)
    }

    async function editUser() {
        let updatedUser = {
            img: imgEdit,
            name: nameEdit,
            price: priceEdit,
            price2: priceEdit,
            number: 50,
            status: false
        }

        try {
            await axios.put(`${api}/${idx}`, updatedUser)
            getUsers()
            setOpenEdit(false)
        } catch (error) {
            console.error(error)
        }
    }

    const onInfo = (user) => {
        setOpenInfo(true)
        setUser(user)
    }

    useEffect(() => {
        getUsers()
    }, [])

    return (
        <>
            <button
                onClick={() => setOpen(true)}
                className="bg-blue-500 w-[120px] text-white px-4 py-2 rounded"
            >
                + Add
            </button>
            
            <AddModal
                open={open}
                setOpen={setOpen}
                img={img}
                setImg={setImg}
                name={name}
                setName={setName}
                price={price}
                setPrice={setPrice}
                addUser={addUser}
            />

            <EditModal
                open={openEdit}
                setOpen={setOpenEdit}
                img={imgEdit}
                setImg={setImgEdit}
                name={nameEdit}
                setName={setNameEdit}
                price={priceEdit}
                setPrice={setPriceEdit}
                editUser={editUser}
            />

            <Dialog open={openInfo} onClose={() => setOpenInfo(false)}>
                <div className="p-5 flex flex-col gap-3">
                    <img src={user.img} className="w-[200px]" />
                    <h1>{user.name}</h1>
                    <p>${user.price}</p>
                    <button onClick={() => setOpenInfo(false)}>Close</button>
                </div>
            </Dialog>

            <div className="flex flex-wrap gap-5">
                {users.map(user => (
                    <UserItem2
                        key={user.id}
                        user={user}
                        onDelete={onDelete}
                        onEdit={onEdit}
                        onInfo={onInfo}
                    />
                ))}
            </div>
        </>
    )
}