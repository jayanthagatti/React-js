import React from 'react'
import "../styles/global.css"
const UserInfo = (props) => {
  return (
    <>
   <center>
     <h1>User Data</h1>
    <h2>Name:{props.name} </h2>
    <h2>Age:{props.age} </h2>
    <h2>Skills:{props.skills.join(",")} </h2>
    <h2>Address:{props.address.city},{props.address.state} </h2>
    <button onClick={props.greet}>Greet</button>
   </center>
    </>
  )
}

export default UserInfo
