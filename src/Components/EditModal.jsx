


import React from 'react'
import Dialog from "@mui/material/Dialog";
import { Button, TextField } from "@mui/material";

export default function EditModal(props) {
  const { open, setOpen, img, setImg, name, setName, price, setPrice, editUser } = props
  
  return (
    <>
      <Dialog open={open} onClose={() => setOpen(false)}>
        <div className="p-5 flex flex-col gap-3">
          <TextField value={img} onChange={(e) => setImg(e.target.value)} label="Image" />
          <TextField value={name} onChange={(e) => setName(e.target.value)} label="Name" />
          <TextField value={price} onChange={(e) => setPrice(e.target.value)} label="Price" />

          <div className="flex gap-3">
            <Button onClick={() => setOpen(false)}>Cancel</Button>
            <Button onClick={editUser}>Save</Button> 
          </div>
        </div>
      </Dialog>
    </>
  )
}