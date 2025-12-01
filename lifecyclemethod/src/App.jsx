import React from 'react'
import Nav from "./components/Nav"
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Component1 from "./pages/Component1"
import Component2 from "./pages/Component2"
const App = () => {
  return (
    <div>
      <Router>
        <Nav />
        <Routes>
          <Route path="/component1" element={<Component1 />} />
          <Route path="/component2" element={<Component2 />} />
        </Routes>
      </Router>
    </div>
  )
}

export default App
