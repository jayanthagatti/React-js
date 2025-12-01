import React,{useEffect, useState} from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom';
const ViewStudent = () => {
                                                          
  const [students,setStudents]=useState([]);
  const navigate=useNavigate()

 function fetchData(){
   axios.get("http://localhost:5000/user")
  .then(res=>{setStudents(res.data)})
  .catch(err=>console.log(err))
 }
 useEffect(()=>{
fetchData()
 },[])

  const handleUpdate=(id)=>{
    navigate(`/update/${id}`)
  }

  const handleDelete=(id)=>{
    axios.delete(`http://localhost:5000/user/${id}`)
    .then(()=>{
      fetchData()
    })
    .catch(err=>{console.log(err)})
  }

  return (
    <>
      <center><h1>List of Students</h1></center>

      {students.map((x)=>{
        return <div key={x.id}>
          <h2>Name: {x.name}</h2>
          <p><b>Mail:</b>{x.mail}</p>
          <p><b>Phone: </b>{x.phone}</p>
          <p><b>Department</b>{x.department}</p>
          <p><b>Course: </b>{x.course}</p>
          <button onClick={()=>{handleUpdate(x.id)}}>Edit</button>
          <button onClick={()=>{handleDelete(x.id)}}>Delete</button>
        </div>
      })}
    </>
  )
}

export default ViewStudent
