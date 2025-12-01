import React,{useEffect,useState} from 'react'

const UseEffectExample = () => {
const [users,setUsers]=useState([])
useEffect(()=>{
    fetch("https://api.github.com/users")
    .then(x=>x.json())
    .then(y=>setUsers(y))
    .catch(err=>console.log(err))
},[])
  return (
    <>
      {users.map((x)=>{
        return <div key={x.id} >
            <h2>ID: {x.id}</h2>
            <h2>Name: {x.login}</h2>
            <img src={x.avatar_url} height={"200px"} width={"200px"} alt="" />
        </div>
      })}
    </>
  )
}

export default UseEffectExample
