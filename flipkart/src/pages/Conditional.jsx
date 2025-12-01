import React,{useState} from 'react'

const Conditional = () => {
    const [visible,setVisible]=useState(false)
    function toggle(){
        setVisible(!visible)
    }
  return (
    <>
      <div className="container">
        <img src="https://m.media-amazon.com/images/I/81pQfKZBmXL.jpg" alt="" />
      </div>
      <h2>Name:Samsung Galaxy A55 5g</h2>
      <h2>Price:30,000 Rs</h2>
      
      <button onClick={toggle}>View More</button>
      {visible && <div>
        <p><b>RAM AND ROM: </b>8GB RAM and 256GB ROM</p>
        <p><b>Camera: </b>200MP and 20MP</p>
        <p><b>Battery:</b> 8000mAh</p>
        <p><b>Processor:</b>Snapdragon 8 </p>
        <p><b>Display: </b>40inch</p></div>}
    </>
  )
}

export default Conditional
