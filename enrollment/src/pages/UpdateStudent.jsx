import React,{ useEffect, useState } from 'react'
import { useNavigate,useParams } from 'react-router-dom'
import axios from 'axios'

const UpdateStudent = () => {
      const [name, setName] = useState("")
      const [mail, setMail] = useState("")
      const [phone, setPhone] = useState("")
      const [department, setDepartment] = useState("")
      const [course, setCourse] = useState("")
      const navigate=useNavigate()
      const {id}=useParams()
  useEffect(()=>{
  axios.get(`http://localhost:5000/user/${id}`)
  .then((response)=>{
    setName(response.data.name)
    setMail(response.data.mail)
    setPhone(response.data.phone)
    setDepartment(response.data.department)
    setCourse(response.data.course)
  })
},[])

const handleUpdate=(e=>{
  e.preventDefault()
  const data={name,mail,phone,department,course}
  axios.put(`http://localhost:5000/user/${id}`,data)
  .then(()=>{
      navigate("/view")
  })
  .catch(err=>{console.log(err)})
})
  return (
    <>
    <center><h1>Update Student</h1></center>
    <center>
        <form action="" onSubmit={handleUpdate}>
            <input type="text" placeholder="enter name" required value={name} onChange={(e)=>{setName(e.target.value)}} /><br /><br />
            <input type="text" placeholder="enter mail" required value={mail} onChange={(e)=>{setMail(e.target.value)}}/><br /><br />
            <input type="text" placeholder="enter phone" required value={phone} onChange={(e)=>{setPhone(e.target.value)}}/><br /><br />
            <input type="text" placeholder="enter department" required value={department} onChange={(e)=>{setDepartment(e.target.value)}}/><br /><br />
            <input type="text" placeholder="enter course" required value={course} onChange={(e)=>{setCourse(e.target.value)}}/><br /><br />
            <button>Update Student</button>
        </form>
      </center>
    </>
  )
}

export default UpdateStudent
