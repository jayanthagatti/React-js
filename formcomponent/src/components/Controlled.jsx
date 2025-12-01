import React,{useState} from 'react'

const Controlled = () => {
    const [user,setUser]=useState("")
    const [password,setPassword]=useState("")
  return (
    <div>
      <h1>User: {user}</h1>
      <h1>Password: {password}</h1>
      <input type="text" value={user} onChange={(e)=>{setUser(e.target.value)}}/><br/>
      
      <input type="text" value={password} onChange={(e)=>{setPassword(e.target.value)}}/>
    </div>
  )
}

export default Controlled
