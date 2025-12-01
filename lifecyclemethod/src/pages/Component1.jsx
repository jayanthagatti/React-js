import React, { useEffect } from 'react'

const Component1 = () => {
    useEffect(() => {
    console.log("component 1 mounted")
    return()=>{
        console.log("component 1 unmounted")
    }
    },[])

  return (
   <>
    <div style={{padding:"20px",border:"2px solid black"}}>
      <h1>Component 1</h1>
    </div>
   </>
  )
}

export default Component1
