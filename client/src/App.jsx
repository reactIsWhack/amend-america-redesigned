import { useState } from 'react'
import './App.css'
import { Routes, Route } from 'react-router'
import Home from './pages/Home/Home.jsx'
import Navbar from './features/Navbar/Navbar.jsx'
import Footer from './features/Footer/Footer.jsx'
import About from './pages/About/About.jsx'


function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
      </Routes>

      <Footer />
    </>
  )
}

export default App
