import React from 'react'
import ReactDOM from 'react-dom'

const Toast = (props) => {
return ReactDOM.createPortal(<div style={{
    position:"fixed",
    right:"20px",
    top:"20px",
    backgroundColor:"black",
    color:"white",
    padding:" 20px 10px",
    borderRadius:"6px",
}}>
    {props.message}
</div>,Document.getElementbyId("portal"))
}

export default Toast
