import React from 'react'
import "../styles/global.css"
import { Link } from 'react-router-dom'

const Nav = () => {
  return (
    <>
    <div className="nav-bar">
        <div className="left">
            <h2>LOGO</h2>
        </div>
        <div className="right">
            <Link to={"/signup"}><h2>SIGNUP</h2></Link>
            <Link to={"/login"}><h2>LOGIN</h2></Link>
        </div>
    </div>
    </>
  )
}

export default Nav;
