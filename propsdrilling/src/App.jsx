import React from 'react'
import GrandParent from './pages/GrandParent'
import { Data } from './context/Data'
const App = () => {
  return (
    <>
      <Data.Provider value={"Hello from Context API"}>
        <GrandParent/>
      </Data.Provider>
    </>
  )
}

export default App
