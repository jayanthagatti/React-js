import React from 'react';
import Home from './pages/Home';
import MapExample from './pages/MapExample';
import FilterExample from './pages/FilterExample';
import ReduceExample from './pages/ReduceExample';
import UserInfo from './pages/UserInfo';

import Employee from './pages/Employee';
const App=()=>{
// let name="Jayanth"
// let age=22
// let skills=["Python","HTML","CSS","JS","React JS"]
// let address={
//   city:"bangalore",
//   state:"KA"
// }
// let greet=()=>{
//   alert("Welocme to Pentagon....")
// }
  return(
    <>
     {/* <Home/> */}
     {/* <MapExample/>
     <FilterExample/>
     <ReduceExample/> */}
     {/* <UserInfo name={name} age={age} skills={skills} address={address} greet={greet}/> */}
    <Employee/>
    </>
  )
}
export default App;