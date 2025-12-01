import React from 'react'

const ReduceExample = () => {
  const numbers=[1,2,3,4,5]
  const data=numbers.reduce((acc,value)=>{
    return acc+value
  },0)

  return (
    <>
    <center>
        <h1>Reduce Example</h1>
        <p>{data}</p>
    </center>
    
    </>
  )
}

export default ReduceExample
