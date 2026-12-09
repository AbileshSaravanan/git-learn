import { useEffect, useState } from "react"
import React from 'react'

function Profile() {
    const [msg,setMsg] = useState(' ')
    const [name,setName] = useState(' ')
    useEffect(()=>{
        console.log('this runs initial render and msg update also')

    ,[msg]})
  return (
    <div>
        <input type="text" value={msg} onChange={(e)=> setMsg(e.target.value)} placeholder="msg"/>
        <input type="text" value={name} onChange={(e)=> setName(e.target.value)} placeholder="name"/>


    </div>
  )
}

export default Profile