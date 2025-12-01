import React from 'react'
const FilterExample=()=>{
    const numbers=[10,20,30,40,50,60,70]
    let filteredData=numbers.filter((x)=>{
        return x>30
    })
    return(
        <>
       
       <center> <h1>Filter Example</h1>

        {filteredData.map((x)=>{
            return <div>
                <p>{x}</p>
            </div>
        })}
        </center>
        </>
    )
}
export default FilterExample;