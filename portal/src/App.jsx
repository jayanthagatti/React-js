import React,{useState} from 'react'
import Toast from "./pages/Toast"
const App = () => {
  const [toast,setToast]=useState("")
  function display(){
    setToast("Item is added to the cart🛒")
    setTimeout(()=>{
      setToast("")
    },2000)
  }
  return (
    <>
      <button onClick={display}>Add to Cart</button>
      {toast && <Toast message={toast}/>}
    </>
  )
}

export default App
