import React from 'react'
import "../styles/global.css"
import { Link } from 'react-router-dom'

const Nav = () => {
  return (
    <div className="nav">
        <div className="left">
            <h2>logo</h2>
        </div>
        <div className="right">
            <Link to={"/"}><h1>Home</h1></Link>
            <Link to={"/add"}><h2>Add</h2></Link>
            <Link to={"/view"}><h2>View</h2></Link>
            
        </div>
    </div>
  )
}

export default Nav