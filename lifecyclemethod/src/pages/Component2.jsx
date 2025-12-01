import React, { useEffect } from 'react' 

const Component2 = () => {
useEffect(() => {
    console.log("component 1 mounted")
    return()=>{
        console.log("component 1 unmounted")
    }
    },[])

  return (
    <>
     style={{padding:"20px",border:"2px solid black"}}>
      <h1 style={{padding:"20px",border:"2px solid black"}}>Component2</h1>
    
    </>
  )
}

export default Component2
