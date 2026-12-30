import React from 'react'
import { Link, Route, Routes } from 'react-router-dom'
import Home from './Components/Home'
import User from './Components/User'
import About from './Components/About'
import Nav from './Components/Nav'
function App() {
  return (
    <div>
      <Nav />
    <Routes>
     

     <Route path="/" element={<Home />} />
     <Route path="/user" element={<User />} />
     <Route path="/about" element={<About/>} />


    </Routes>
    </div>
  )
}

export default App
