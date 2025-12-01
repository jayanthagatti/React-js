import React,{useContext} from 'react'
import { Data } from '../context/Data'

const Child = () => {
    const name=useContext(Data);
  return (
    <>
      <h1>This is Child...{name}</h1>

    </>
  )
}

export default Child
