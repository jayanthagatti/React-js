import React,{useState} from 'react'
import "../styles/global.css"
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
const AddStudent = () => {
    const [name, setName] = useState("")
    const [mail, setMail] = useState("")
    const [phone, setPhone] = useState("")
    const [department, setDepartment] = useState("")
    const [course, setCourse] = useState("")
    const navigate=useNavigate()
    const handleForm=(e)=>{
      e.preventDefault();
      const data={name,mail,phone,department,course};
      axios.post("http://localhost:5000/user",data)
      .then(()=>{
        setName("")
        setMail("")
        setPhone("")
        setDepartment("")
        setCourse("")
        navigate("/view")
      })
      .catch(err=>{console.log(err)})

    }
  return (
    <>
      <center>Add Student</center>
      <center>
        <form action="" onSubmit={handleForm}>
            <input type="text" placeholder="enter name" required value={name} onChange={(e)=>{setName(e.target.value)}} /><br /><br />
            <input type="text" placeholder="enter mail" required value={mail} onChange={(e)=>{setMail(e.target.value)}}/><br /><br />
            <input type="text" placeholder="enter phone" required value={phone} onChange={(e)=>{setPhone(e.target.value)}}/><br /><br />
            <input type="text" placeholder="enter department" required value={department} onChange={(e)=>{setDepartment(e.target.value)}}/><br /><br />
            <input type="text" placeholder="enter course" required value={course} onChange={(e)=>{setCourse(e.target.value)}}/><br /><br />
            <button>Add Student</button>
        </form>
      </center>
    </>
  )
}

export default AddStudent
