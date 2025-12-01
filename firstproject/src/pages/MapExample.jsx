import React from 'react'

const MapExample=()=>{
let cartoon=["Motu Patlu","Tom and Jerry","Doremon","Ben 10","Shin chan"]
console.log(cartoon);
    return(
        <>
       <center> <h1>Map Example</h1>
        {cartoon.map((y)=>{
            return <div>
                <p>{y}</p>
            </div>
        })}
        </center>
        </>
    )
}
export default MapExample;