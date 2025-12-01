import React from 'react'
import "../styles/global.css"
const Employee = () => {
  return (
    <div>

       <center>
         <h1>Emplpoyee Table</h1>
      <table border="10" cellspacing="10" cellpadding="5">
        <tr>
            <th>EmID</th>
            <th>Name</th>
            <th>Dept</th>
            <th>Salary</th>
        </tr>
        <tr>
            <td>001</td>
            <td>alice</td>
            <td>AI</td>
            <td>30000</td>
        </tr>
        <tr>
            <td>002</td>
            <td>Bob</td>
            <td>Python</td>
            <td>40000</td>
        </tr>
        <tr>
            <td>003</td>
            <td>abhi</td>
            <td>Java</td>
            <td>50000</td>
        </tr>
      </table>
       </center>
    </div>
  )
}

export default Employee
