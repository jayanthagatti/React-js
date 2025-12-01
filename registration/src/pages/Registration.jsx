import React,{useState} from 'react'
import axios from 'axios'

// import "../styles/global.css"
const Registration = () => {
      const [user, setUser] = useState("")
      const [email, setEmail] = useState("")
      const [password, setPassword] = useState("")

      function handleform(e){
        e.preventDefault()

        const data={
            user:user,
            email:email,
            password:password
        }

        axios.post("http://localhost:5000/users",data)
        .then(()=>{
            alert("Data Saved Sucessfully.....")
            setUser("")
            setEmail("")
            setPassword("")

        })
        .catch(err=>console.log(err))
      }
  return (
    <>
        <center>
        <h1>User Registration</h1>
      <form action="" onSubmit={handleform}>
        <input type="text" placeholder="Enter Username" required value={user} onChange={(e)=>{setUser(e.target.value)}}/> <br /> <br />

        <input type="email" placeholder="Enter Email" required value={email} onChange={(e)=>{setEmail(e.target.value)}}/> <br /> <br />

        <input type="password" placeholder="Enter Password" required value={password} onChange={(e)=>{setPassword(e.target.value)}}/> <br /><br />

        <button>Register</button> <br /> <br />
      </form>
      </center>
    </>
  )
}

export default Registration
