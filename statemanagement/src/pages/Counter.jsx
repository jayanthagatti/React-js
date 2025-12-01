import React,{useState} from 'react'
import "../styles/global.css"
const Counter = () => {
    const [state,setState]=useState(0);
    function increase(){
        setState(state+1)
    }
    function decrease(){
        setState(state-1)
    }
    function reset(){
        setState(0)
    }

  return (
    <>
    <div className="counter-container">
      <h1>Counter Application</h1>
    
    <div className="counter-box">
      <h2>{state}</h2>
    </div>

    
    <div className="button-group">
    <button onClick={increase} className="btn">Increment</button>
    <button onClick={decrease} className="btn">Decrement</button>
    <button onClick={reset} className="btn reset">Reset</button>
    
    </div>
    </div>
    </>
  )
}

export default Counter
