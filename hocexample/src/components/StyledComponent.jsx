import React from 'react'

const StyledComponent = (WrappedComponent) => {
    return ()=>{
        return (
            <>
            <div style={{backgroundColor:"black",color:"red"}}>
                <WrappedComponent/>
            </div>
            </>
        )
    }
}

export default StyledComponent
