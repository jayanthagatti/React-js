import React from 'react'
import { Link } from 'react-router-dom'

const Nav = () => {
  return (
    <>
        <div>
            <Link to={"/component1"}><h1 style={{marginRight:"50px"}}>Component 1</h1></Link>
            <Link to={"/component2"}><h1 style={{marginRight:"50px"}}>Component 2</h1></Link>
            
        </div>
    </>
  )
}

export default Nav